import kotlinx.coroutines.test.runTest
import kotlinx.datetime.FixedOffsetTimeZone
import kotlinx.datetime.TimeZone
import kotlinx.datetime.UtcOffset
import kotlinx.datetime.offsetAt
import kotlinx.datetime.toInstant
import kotlinx.datetime.toLocalDateTime
import mirrg.xarpite.RuntimeContext
import mirrg.xarpite.UnsupportedIoContext
import mirrg.xarpite.compilers.objects.FluoriteArray
import mirrg.xarpite.compilers.objects.FluoriteBig
import mirrg.xarpite.compilers.objects.FluoriteInt
import mirrg.xarpite.compilers.objects.FluoriteObject
import mirrg.xarpite.compilers.objects.toFluoriteString
import mirrg.xarpite.mounts.createCommonMounts
import mirrg.xarpite.operations.FluoriteException
import mirrg.xarpite.test.array
import mirrg.xarpite.test.big
import mirrg.xarpite.test.boolean
import mirrg.xarpite.test.double
import mirrg.xarpite.test.eval
import mirrg.xarpite.test.get
import mirrg.xarpite.test.int
import mirrg.xarpite.test.string
import mirrg.xarpite.withEvaluator
import kotlin.test.Test
import kotlin.test.assertEquals
import kotlin.test.assertFailsWith
import kotlin.test.assertFalse
import kotlin.test.assertSame
import kotlin.test.assertTrue
import kotlin.time.Instant

class TimeTest {

    private val fixedInstant = Instant.fromEpochSeconds(946652400, 123456789)
    private val fixedTimeZone: TimeZone = FixedOffsetTimeZone(UtcOffset(hours = 9))
    private val ioContext = object : UnsupportedIoContext() {
        override fun getCurrentInstant() = fixedInstant
        override fun getSystemTimeZone() = fixedTimeZone
    }

    @Test
    fun now() = runTest {
        RuntimeContext.SUPPORTED_API_VERSIONS.forEach { apiVersion ->
            val now = eval("NOW()", ioContext = ioContext, apiVersion = apiVersion)
            assertTrue(now is FluoriteBig)
            assertEquals("946652400", now.toString())
        }
    }

    @Test
    fun nowUsesIoContext() = runTest {
        RuntimeContext.SUPPORTED_API_VERSIONS.forEach { apiVersion ->
            var instantReads = 0
            var timeZoneReads = 0
            val ioContext = object : UnsupportedIoContext() {
                override fun getCurrentInstant(): Instant {
                    instantReads++
                    return fixedInstant
                }

                override fun getSystemTimeZone(): TimeZone {
                    timeZoneReads++
                    return fixedTimeZone
                }
            }

            assertEquals("946652400", eval("NOW()", ioContext = ioContext, apiVersion = apiVersion).toString())
            assertEquals("1999-12-31T15:00:00.123456789Z", eval("INSTANT.now().&", ioContext = ioContext, apiVersion = apiVersion).string)
            assertEquals(2, instantReads)
            assertEquals(0, timeZoneReads)
            assertEquals("2000-01-01T00:00:00.123456789+09:00", eval("OFFSET_TIME.now().&", ioContext = ioContext, apiVersion = apiVersion).string)
            assertEquals("2000-01-01T00:00:00.123456789", eval("LOCAL_TIME.now().&", ioContext = ioContext, apiVersion = apiVersion).string)
            assertEquals(4, instantReads)
            assertEquals(2, timeZoneReads)
        }
    }

    @Test
    fun nowIsNotCached() = runTest {
        var currentInstant = fixedInstant
        val ioContext = object : UnsupportedIoContext() {
            override fun getCurrentInstant() = currentInstant
        }
        withEvaluator(ioContext) { context, evaluator ->
            evaluator.defineMounts(context.run { createCommonMounts() })
            assertEquals("946652400", evaluator.get("NOW()").toString())
            currentInstant = Instant.fromEpochSeconds(2147483648, 987654321)
            assertEquals("2147483648", evaluator.get("NOW()").toString())
            currentInstant = Instant.fromEpochSeconds(-1, 999999999)
            assertEquals("-1", evaluator.get("NOW()").toString())
        }
    }

    @Test
    fun nowInString() = runTest {
        assertEquals("946652400-title.md", eval(""" "$(NOW())-title.md" """, ioContext = ioContext).string)
    }

    @Test
    fun nowErrors() = runTest {
        assertFailsWith<FluoriteException> { eval("NOW(0)", ioContext = ioContext) }
        assertFailsWith<FluoriteException> { eval("NOW(0; 1)", ioContext = ioContext) }
    }

    @Test
    fun instantNow() = runTest {
        RuntimeContext.SUPPORTED_API_VERSIONS.forEach { apiVersion ->
            val instant = eval("INSTANT.now()", ioContext = ioContext, apiVersion = apiVersion)
            assertTrue(instant is FluoriteObject)
            assertEquals(fixedInstant, instant.toInstant())
        }
    }

    @Test
    fun offsetTimeNow() = runTest {
        RuntimeContext.SUPPORTED_API_VERSIONS.forEach { apiVersion ->
            val offsetTime = eval("OFFSET_TIME.now()", ioContext = ioContext, apiVersion = apiVersion)
            assertTrue(offsetTime is FluoriteObject)
            assertEquals(fixedInstant, offsetTime.toInstant())
            assertEquals(32400, offsetTime.map["_offsetSeconds"]!!.int)
        }
    }

    @Test
    fun localTimeNow() = runTest {
        RuntimeContext.SUPPORTED_API_VERSIONS.forEach { apiVersion ->
            val localTime = eval("LOCAL_TIME.now()", ioContext = ioContext, apiVersion = apiVersion)
            assertTrue(localTime is FluoriteObject)
            assertEquals(Instant.fromEpochSeconds(946684800, 123456789), localTime.toInstant())
        }
    }

    @Test
    fun timeNowIsNotCached() = runTest {
        var currentInstant = fixedInstant
        var currentTimeZone = fixedTimeZone
        val ioContext = object : UnsupportedIoContext() {
            override fun getCurrentInstant() = currentInstant
            override fun getSystemTimeZone() = currentTimeZone
        }
        withEvaluator(ioContext) { context, evaluator ->
            evaluator.defineMounts(context.run { createCommonMounts() })
            listOf(
                Pair(fixedInstant, fixedTimeZone),
                Pair(fixedInstant, FixedOffsetTimeZone(UtcOffset(hours = -3, minutes = -30))),
                Pair(Instant.fromEpochSeconds(946684801, 987654321), TimeZone.UTC),
            ).forEach { (instant, timeZone) ->
                currentInstant = instant
                currentTimeZone = timeZone
                listOf("INSTANT", "OFFSET_TIME", "LOCAL_TIME").forEach { name ->
                    val value = evaluator.get("$name.now()") as FluoriteObject
                    val expected = if (name == "LOCAL_TIME") instant.toLocalDateTime(timeZone).toInstant(TimeZone.UTC) else instant
                    assertEquals(expected, value.toInstant())
                    if (name == "OFFSET_TIME") assertEquals(timeZone.offsetAt(instant).totalSeconds, value.map["_offsetSeconds"]!!.int)
                }
            }
        }
    }

    @Test
    fun timeNowErrors() = runTest {
        listOf("INSTANT", "OFFSET_TIME", "LOCAL_TIME").forEach { name ->
            assertFailsWith<FluoriteException> { eval("$name.now(0)", ioContext = ioContext) }
            assertFailsWith<FluoriteException> { eval("$name.now(0; 1)", ioContext = ioContext) }
        }
    }

    @Test
    fun timeParse() = runTest {
        RuntimeContext.SUPPORTED_API_VERSIONS.forEach { apiVersion ->
            listOf(
                Triple("INSTANT", "2001-02-03", "2001-02-03T00:00:00Z"),
                Triple("INSTANT", "2001-02-03Z", "2001-02-03T00:00:00Z"),
                Triple("INSTANT", "2001-02-03T04:05:06", "2001-02-03T04:05:06Z"),
                Triple("INSTANT", "2001-02-03T04:05:06Z", "2001-02-03T04:05:06Z"),
                Triple("INSTANT", "2001-02-03T04:05:06.007", "2001-02-03T04:05:06.007Z"),
                Triple("INSTANT", "2001-02-03T04:05:06.007Z", "2001-02-03T04:05:06.007Z"),
                Triple("INSTANT", "2001-02-03T04:05:06.0078", "2001-02-03T04:05:06.007800Z"),
                Triple("INSTANT", "2001-02-03T04:05:06.007008009", "2001-02-03T04:05:06.007008009Z"),
                Triple("INSTANT", "2001-02-03T04:05:06.007008009Z", "2001-02-03T04:05:06.007008009Z"),
                Triple("OFFSET_TIME", "2001-02-03Z", "2001-02-03T00:00:00Z"),
                Triple("OFFSET_TIME", "2001-02-03T04:05:06+10:00", "2001-02-03T04:05:06+10:00"),
                Triple("OFFSET_TIME", "2001-02-03T04:05:06.007-10:11", "2001-02-03T04:05:06.007-10:11"),
                Triple("OFFSET_TIME", "2001-02-03T04:05:06.007008009+10:11", "2001-02-03T04:05:06.007008009+10:11"),
                Triple("LOCAL_TIME", "2001-02-03", "2001-02-03T00:00:00"),
                Triple("LOCAL_TIME", "2001-02-03T04:05:06", "2001-02-03T04:05:06"),
                Triple("LOCAL_TIME", "2001-02-03T04:05:06.007", "2001-02-03T04:05:06.007"),
                Triple("LOCAL_TIME", "2001-02-03T04:05:06.007008009", "2001-02-03T04:05:06.007008009"),
                Triple("INSTANT", "1969-12-31T23:59:59.999999999", "1969-12-31T23:59:59.999999999Z"),
                Triple("INSTANT", "2001-02-03T04:05:06.1200", "2001-02-03T04:05:06.120Z"),
                Triple("OFFSET_TIME", "2001-02-03T04:05:06.000000000+00:00", "2001-02-03T04:05:06Z"),
                Triple("OFFSET_TIME", "2001-02-03-00:00", "2001-02-03T00:00:00Z"),
                Triple("LOCAL_TIME", "2001-02-03T04:05:06.1200", "2001-02-03T04:05:06.120"),
                Triple("LOCAL_TIME", "0000-01-01", "0000-01-01T00:00:00"),
                Triple("LOCAL_TIME", "9999-12-31", "9999-12-31T00:00:00"),
                Triple("LOCAL_TIME", "2000-02-29", "2000-02-29T00:00:00"),
            ).forEach { (name, text, expected) ->
                assertEquals(expected, eval("""$name.parse("$text").&""", apiVersion = apiVersion).string)
            }
        }
    }

    @Test
    fun timeParsePrecision() = runTest {
        listOf(
            Pair("1", 100000000),
            Pair("12", 120000000),
            Pair("123", 123000000),
            Pair("1234", 123400000),
            Pair("12345", 123450000),
            Pair("123456", 123456000),
            Pair("1234567", 123456700),
            Pair("12345678", 123456780),
            Pair("123456789", 123456789),
            Pair("000000001", 1),
            Pair("000000000", 0),
        ).forEach { (fraction, nanoseconds) ->
            listOf(
                Pair("INSTANT", ""),
                Pair("INSTANT", "Z"),
                Pair("OFFSET_TIME", "Z"),
                Pair("LOCAL_TIME", ""),
            ).forEach { (name, offset) ->
                val value = eval("""$name.parse("1970-01-01T00:00:00.$fraction$offset")""") as FluoriteObject
                assertEquals(Instant.fromEpochSeconds(0, nanoseconds), value.toInstant())
            }
        }
    }

    @Test
    fun timeParseValues() = runTest {
        listOf(
            Triple("2001-02-03Z", 981158400L, 0),
            Triple("2001-02-03T04:05:06+10:00", 981137106L, 36000),
            Triple("2001-02-03T04:05:06-10:11", 981209766L, -36660),
            Triple("1970-01-01T00:00:00+18:00", -64800L, 64800),
            Triple("1970-01-01T00:00:00-18:00", 64800L, -64800),
        ).forEach { (text, epochSeconds, offsetSeconds) ->
            val offsetTime = eval("""OFFSET_TIME.parse("$text")""") as FluoriteObject
            assertEquals(Instant.fromEpochSeconds(epochSeconds), offsetTime.toInstant())
            assertEquals(offsetSeconds, offsetTime.map["_offsetSeconds"]!!.int)
        }
        listOf("INSTANT", "LOCAL_TIME").forEach { name ->
            val value = eval("""$name.parse("2038-01-19T03:14:08")""") as FluoriteObject
            assertEquals(Instant.fromEpochSeconds(2147483648), value.toInstant())
            assertTrue("_offsetSeconds" !in value.map)
        }
    }

    @Test
    fun timeParseObjects() = runTest {
        listOf("INSTANT", "OFFSET_TIME", "LOCAL_TIME").forEach { name ->
            val offset = if (name == "OFFSET_TIME") "Z" else ""
            assertTrue(eval("""PARENT($name.parse("2001-02-03$offset")) == $name""").boolean)
            assertTrue(eval("""$name.parse("2001-02-03$offset") ?= OBJECT""").boolean)
        }
    }

    @Test
    fun timeParseErrors() = runTest {
        listOf(
            "",
            "04:05:06",
            "2001-02",
            "2001-2-03",
            "2001-02-3",
            "2001/02/03",
            "001-02-03",
            "10000-02-03",
            "+2001-02-03",
            "2001-02-03.007",
            "2001-02-03t04:05:06",
            "2001-02-03 04:05:06",
            "2001-02-03T04:05",
            "2001-02-03T4:05:06",
            "2001-02-03T04:05:06.",
            "2001-02-03T04:05:06.1234567890",
            "2001-02-03T04:05:06,007",
            "2001-02-29",
            "2001-00-03",
            "2001-13-03",
            "2001-02-00",
            "2001-02-30",
            "2001-02-03T24:00:00",
            "2001-02-03T04:60:00",
            "2001-02-03T04:05:60",
            " 2001-02-03",
            "2001-02-03 ",
        ).forEach { text ->
            listOf("INSTANT", "OFFSET_TIME", "LOCAL_TIME").forEach { name ->
                val offset = if (name == "OFFSET_TIME") "Z" else ""
                assertFailsWith<IllegalArgumentException>("$name.parse: $text$offset") { eval("""$name.parse("$text$offset")""") }
            }
        }
    }

    @Test
    fun timeParseOffsetErrors() = runTest {
        listOf("INSTANT", "LOCAL_TIME").forEach { name ->
            listOf("+00:00", "-00:00", "+09:00", "-10:11", "z", "ZZ", "+00:00Z", "Z+00:00").forEach { offset ->
                assertFailsWith<IllegalArgumentException> { eval("""$name.parse("2001-02-03T04:05:06$offset")""") }
            }
        }
        assertFailsWith<IllegalArgumentException> { eval("""LOCAL_TIME.parse("2001-02-03T04:05:06Z")""") }
        listOf("", "z", "+09", "+0900", "+09:00:30", "+19:00", "+18:01", "+09:60", "Z+09:00").forEach { offset ->
            assertFailsWith<IllegalArgumentException> { eval("""OFFSET_TIME.parse("2001-02-03T04:05:06$offset")""") }
        }
    }

    @Test
    fun timeParseUsage() = runTest {
        listOf("INSTANT", "OFFSET_TIME", "LOCAL_TIME").forEach { name ->
            listOf("", "0", "NULL", "[]", "\"2001-02-03\"; \"2001-02-03\"").forEach { arguments ->
                assertFailsWith<FluoriteException> { eval("$name.parse($arguments)") }
            }
        }
    }

    @Test
    fun timeOf() = runTest {
        RuntimeContext.SUPPORTED_API_VERSIONS.forEach { apiVersion ->
            listOf(
                Pair("INSTANT.of(981173106)", "2001-02-03T04:05:06Z"),
                Pair("INSTANT.of(981173106.125)", "2001-02-03T04:05:06.125Z"),
                Pair("INSTANT.of(981173106; 125_000_000)", "2001-02-03T04:05:06.125Z"),
                Pair("OFFSET_TIME.of(981173106; 0)", "2001-02-03T04:05:06Z"),
                Pair("OFFSET_TIME.of(981173106.125; 3600)", "2001-02-03T05:05:06.125+01:00"),
                Pair("OFFSET_TIME.of(981173106; 125_000_000; -3600 * 5)", "2001-02-02T23:05:06.125-05:00"),
                Pair("LOCAL_TIME.of(981173106)", "2001-02-03T04:05:06"),
                Pair("LOCAL_TIME.of(981173106.125)", "2001-02-03T04:05:06.125"),
                Pair("LOCAL_TIME.of(981173106; 125_000_000)", "2001-02-03T04:05:06.125"),
            ).forEach { (src, expected) ->
                assertEquals(expected, eval("$src.&", apiVersion = apiVersion).string)
            }
        }
    }

    @Test
    fun timeOfValues() = runTest {
        listOf("INSTANT", "OFFSET_TIME", "LOCAL_TIME").forEach { name ->
            val offset = if (name == "OFFSET_TIME") "; 3600" else ""
            listOf(
                "981173106; 125000000",
                "981173106.125; 0",
                "981173106.125; 125000000",
                "BIG.of(981173106); BIG.of(125000000)",
                "DOUBLE.of(981173106); DOUBLE.of(125000000)",
            ).forEach { arguments ->
                val value = eval("$name.of($arguments$offset)", ioContext = UnsupportedIoContext()) as FluoriteObject
                val nanoseconds = if (arguments == "981173106.125; 125000000") 250000000 else 125000000
                assertEquals(Instant.fromEpochSeconds(981173106, nanoseconds), value.toInstant())
                if (name == "OFFSET_TIME") assertEquals(3600, value.map["_offsetSeconds"]!!.int)
                assertTrue(eval("PARENT($name.of($arguments$offset)) == $name").boolean)
            }
        }
    }

    @Test
    fun timeOfRounding() = runTest {
        listOf("INSTANT", "OFFSET_TIME", "LOCAL_TIME").forEach { name ->
            val offset = if (name == "OFFSET_TIME") "; 0" else ""
            listOf(
                Pair("0.1", Instant.fromEpochSeconds(0, 100000000)),
                Pair("-0.1", Instant.fromEpochSeconds(-1, 900000000)),
                Pair("0; 1.4", Instant.fromEpochSeconds(0, 1)),
                Pair("0; 1.5", Instant.fromEpochSeconds(0, 2)),
                Pair("0; -1.4", Instant.fromEpochSeconds(-1, 999999999)),
                Pair("0; -1.5", Instant.fromEpochSeconds(-1, 999999999)),
                Pair("0.0000000004", Instant.fromEpochSeconds(0)),
                Pair("0.0000000006", Instant.fromEpochSeconds(0, 1)),
                Pair("0.0000000004; 0.4", Instant.fromEpochSeconds(0, 1)),
                Pair("0.125; 0.5", Instant.fromEpochSeconds(0, 125000001)),
                Pair("-0.125; -0.5", Instant.fromEpochSeconds(-1, 875000000)),
            ).forEach { (arguments, expected) ->
                val value = eval("$name.of($arguments$offset)") as FluoriteObject
                assertEquals(expected, value.toInstant())
            }
        }
        listOf(Pair("1.4", 1), Pair("1.5", 2), Pair("-1.4", -1), Pair("-1.5", -1), Pair("BIG.of(3600)", 3600)).forEach { (offset, expected) ->
            val offsetTime = eval("OFFSET_TIME.of(0; $offset)") as FluoriteObject
            assertEquals(expected, offsetTime.map["_offsetSeconds"]!!.int)
        }
    }

    @Test
    fun timeOfCarry() = runTest {
        listOf("INSTANT", "OFFSET_TIME", "LOCAL_TIME").forEach { name ->
            val offset = if (name == "OFFSET_TIME") "; 0" else ""
            listOf(
                Pair("0; 1000000000", Instant.fromEpochSeconds(1)),
                Pair("0; -1", Instant.fromEpochSeconds(-1, 999999999)),
                Pair("1; -1000000000", Instant.fromEpochSeconds(0)),
                Pair("1; -1000000001", Instant.fromEpochSeconds(-1, 999999999)),
                Pair("0; 999999999.5", Instant.fromEpochSeconds(1)),
                Pair("0.875; 125000000", Instant.fromEpochSeconds(1)),
                Pair("-0.875; -125000000", Instant.fromEpochSeconds(-1)),
                Pair("0; BIG.of(3000000001)", Instant.fromEpochSeconds(3, 1)),
                Pair("0; BIG.of(-3000000001)", Instant.fromEpochSeconds(-4, 999999999)),
                Pair("0; DOUBLE.of(\"9.223372036854776e18\")", Instant.fromEpochSeconds(9223372036, 854775808)),
                Pair("0; DOUBLE.of(\"-9.223372036854776e18\")", Instant.fromEpochSeconds(-9223372037, 145224192)),
                Pair("0; BIG.of(\"100000000000000000001\")", Instant.fromEpochSeconds(100000000000, 1)),
                Pair("BIG.of(\"-100000000000000000000\"); BIG.of(\"100000000000000000000000000001\")", Instant.fromEpochSeconds(0, 1)),
            ).forEach { (arguments, expected) ->
                val value = eval("$name.of($arguments$offset)") as FluoriteObject
                assertEquals(expected, value.toInstant())
            }
        }
        listOf("9007199254740993", "-9007199254740993").forEach { seconds ->
            val instant = eval("INSTANT.of(BIG.of(\"$seconds\"); 1)") as FluoriteObject
            assertEquals(Instant.fromEpochSeconds(seconds.toLong(), 1), instant.toInstant())
        }
    }

    @Test
    fun timeOfUsage() = runTest {
        listOf("INSTANT", "LOCAL_TIME").forEach { name ->
            listOf("", "0; 0; 0", "\"0\"", "NULL", "[]", "0; \"0\"", "0; NULL", "0; []").forEach { arguments ->
                assertFailsWith<FluoriteException> { eval("$name.of($arguments)") }
            }
        }
        listOf("", "0", "0; 0; 0; 0", "\"0\"; 0", "NULL; 0", "[]; 0", "0; \"0\"", "0; NULL", "0; []", "0; NULL; 0", "0; 0; NULL").forEach { arguments ->
            assertFailsWith<FluoriteException> { eval("OFFSET_TIME.of($arguments)") }
        }
    }

    @Test
    fun timeOfRange() = runTest {
        listOf("INSTANT", "OFFSET_TIME", "LOCAL_TIME").forEach { name ->
            val offset = if (name == "OFFSET_TIME") "; 0" else ""
            listOf("NAN", "INFINITY", "NEGATIVE_INFINITY").forEach { number ->
                assertFailsWith<IllegalArgumentException> { eval("$name.of($number$offset)") }
                assertFailsWith<IllegalArgumentException> { eval("$name.of(0; $number$offset)") }
            }
            assertFailsWith<IllegalArgumentException> { eval("$name.of(40000000000000000.0$offset)") }
        }
        listOf("64801", "-64801", "INFINITY", "NEGATIVE_INFINITY").forEach { offset ->
            assertFailsWith<IllegalArgumentException> { eval("OFFSET_TIME.of(0; $offset)") }
        }
        assertFailsWith<FluoriteException> { eval("OFFSET_TIME.of(0; NAN)") }
        assertEquals(64800, (eval("OFFSET_TIME.of(0; 64800)") as FluoriteObject).map["_offsetSeconds"]!!.int)
        assertEquals(-64800, (eval("OFFSET_TIME.of(0; -64800)") as FluoriteObject).map["_offsetSeconds"]!!.int)
    }

    @Test
    fun timeOfEpoch() = runTest {
        RuntimeContext.SUPPORTED_API_VERSIONS.forEach { apiVersion ->
            listOf(
                Triple("ofEpochSeconds", "-1", "-1000000000"),
                Triple("ofEpochSeconds", "2147483648", "2147483648000000000"),
                Triple("ofEpochSeconds", "0.125", "125000000"),
                Triple("ofEpochMilliseconds", "-1", "-1000000"),
                Triple("ofEpochMilliseconds", "981147906007", "981147906007000000"),
                Triple("ofEpochMilliseconds", "0.125", "125000"),
                Triple("ofEpochMilliseconds", "-1000.125", "-1000125000"),
                Triple("ofEpochNanoseconds", "-1", "-1"),
                Triple("ofEpochNanoseconds", "32503680000000000001", "32503680000000000001"),
            ).forEach { (method, epoch, nanoseconds) ->
                val instant = "INSTANT.$method($epoch)"
                val offsetTime = "OFFSET_TIME.$method($epoch; 3600.5)"
                val localTime = "LOCAL_TIME.$method($epoch)"
                assertTrue(eval("$instant == INSTANT.of(0; $nanoseconds)", apiVersion = apiVersion).boolean, instant)
                assertTrue(eval("$offsetTime == OFFSET_TIME.of(0; $nanoseconds; 3601)", apiVersion = apiVersion).boolean, offsetTime)
                assertTrue(eval("$localTime == LOCAL_TIME.of(0; $nanoseconds)", apiVersion = apiVersion).boolean, localTime)
            }
        }
    }

    @Test
    fun timeOfEpochRounding() = runTest {
        RuntimeContext.SUPPORTED_API_VERSIONS.forEach { apiVersion ->
            listOf(
                Triple("ofEpochSeconds", "0.0000000004", 0),
                Triple("ofEpochSeconds", "0.0000000006", 1),
                Triple("ofEpochSeconds", "-0.0000000004", 0),
                Triple("ofEpochSeconds", "-0.0000000006", -1),
                Triple("ofEpochMilliseconds", "0.0000004", 0),
                Triple("ofEpochMilliseconds", "0.0000006", 1),
                Triple("ofEpochMilliseconds", "-0.0000004", 0),
                Triple("ofEpochMilliseconds", "-0.0000006", -1),
                Triple("ofEpochNanoseconds", "1.25", 1),
                Triple("ofEpochNanoseconds", "1.75", 2),
                Triple("ofEpochNanoseconds", "-1.25", -1),
                Triple("ofEpochNanoseconds", "-1.75", -2),
                Triple("ofEpochNanoseconds", "999999999.75", 1000000000),
            ).forEach { (method, epoch, nanoseconds) ->
                val expected = Instant.fromEpochSeconds(0, nanoseconds)
                listOf(
                    "INSTANT.$method($epoch)",
                    "OFFSET_TIME.$method($epoch; 3600)",
                    "LOCAL_TIME.$method($epoch)",
                ).forEach { src ->
                    val value = eval(src, apiVersion = apiVersion) as FluoriteObject
                    assertEquals(expected, value.toInstant(), src)
                }
            }
        }
    }

    @Test
    fun timeOfEpochUsage() = runTest {
        listOf("ofEpochSeconds", "ofEpochMilliseconds", "ofEpochNanoseconds").forEach { method ->
            listOf(
                "INSTANT.$method()",
                "INSTANT.$method(0; 0)",
                """INSTANT.$method("0")""",
                "OFFSET_TIME.$method(0)",
                "OFFSET_TIME.$method(0; 0; 0)",
                """OFFSET_TIME.$method("0"; 0)""",
                """OFFSET_TIME.$method(0; "0")""",
                "LOCAL_TIME.$method()",
                "LOCAL_TIME.$method(0; 0)",
                """LOCAL_TIME.$method("0")""",
            ).forEach { src ->
                assertFailsWith<FluoriteException> { eval(src) }
            }
        }
    }

    @Test
    fun timeOfEpochRange() = runTest {
        listOf(
            Pair("ofEpochSeconds", "40000000000000000"),
            Pair("ofEpochMilliseconds", "40000000000000000000"),
            Pair("ofEpochNanoseconds", "40000000000000000000000000"),
        ).forEach { (method, outOfRange) ->
            assertFailsWith<IllegalArgumentException> { eval("INSTANT.$method($outOfRange)") }
            assertFailsWith<IllegalArgumentException> { eval("OFFSET_TIME.$method($outOfRange; 0)") }
            assertFailsWith<IllegalArgumentException> { eval("LOCAL_TIME.$method($outOfRange)") }

            listOf("64801", "-64801").forEach { offset ->
                assertFailsWith<IllegalArgumentException> { eval("OFFSET_TIME.$method(0; $offset)") }
            }
            listOf(Pair("64800.25", 64800), Pair("-64800.25", -64800)).forEach { (offset, expected) ->
                val offsetTime = eval("OFFSET_TIME.$method(0; $offset)") as FluoriteObject
                assertEquals(expected, offsetTime.map["_offsetSeconds"]!!.int)
            }
        }
    }

    @Test
    fun timeObjects() = runTest {
        RuntimeContext.SUPPORTED_API_VERSIONS.forEach { apiVersion ->
            listOf("INSTANT", "OFFSET_TIME", "LOCAL_TIME").forEach { name ->
                assertTrue(eval("$name.now() ?= $name", ioContext = ioContext, apiVersion = apiVersion).boolean)
                assertTrue(eval("$name.now() ?= OBJECT", ioContext = ioContext, apiVersion = apiVersion).boolean)
                assertTrue(eval("PARENT($name.now()) == $name", ioContext = ioContext, apiVersion = apiVersion).boolean)
                assertTrue(eval("PARENT($name) == OBJECT", ioContext = ioContext, apiVersion = apiVersion).boolean)
                assertEquals(123, eval("x := $name.now(); x.item = 123; x.item", ioContext = ioContext, apiVersion = apiVersion).int)
                assertEquals(456, eval("x := $name.now(); x(\"item\") = 456; x(\"item\")", ioContext = ioContext, apiVersion = apiVersion).int)
                assertTrue(eval("x := $name.now(); text := x.&; x.item = 123; x -= \"item\"; x.& == text", ioContext = ioContext, apiVersion = apiVersion).boolean)
                assertTrue(eval("x := $name.now(); x == x", ioContext = ioContext, apiVersion = apiVersion).boolean)
            }
        }
    }

    @Test
    fun timeObjectEquality() = runTest {
        listOf("INSTANT", "OFFSET_TIME", "LOCAL_TIME").forEach { name ->
            val left = eval("$name{_epochSeconds: BIG.of(0); _nanosecondsOfSecond: 0}", ioContext = ioContext) as FluoriteObject
            val right = FluoriteObject(left.parent, left.map.toMutableMap())
            assertEquals(false, left == right)
            assertEquals(false, left.strictEquals(right))
            assertEquals(true, left.strictEquals(left))
        }
    }

    @Test
    fun timeEquality() = runTest {
        RuntimeContext.SUPPORTED_API_VERSIONS.forEach { apiVersion ->
            listOf("INSTANT", "OFFSET_TIME", "LOCAL_TIME").forEach { name ->
                val offset = if (name == "OFFSET_TIME") "; 0" else ""
                """
                    a := $name.of(0$offset)
                    b := $name.of(0$offset)
                    [a == b, a != b, a === b, a !== b, a == a]
                """.let { assertEquals("[TRUE;FALSE;FALSE;TRUE;TRUE]", eval(it, apiVersion = apiVersion).array()) }

                listOf(
                    Triple("0.125", "0; 125000000", true),
                    Triple("0; 1000000000", "1", true),
                    Triple("0; -1", "-1; 999999999", true),
                    Triple("0", "1", false),
                    Triple("0; 1", "0; 2", false),
                    Triple("BIG.of(\"9007199254740993\")", "BIG.of(\"9007199254740993\")", true),
                    Triple("BIG.of(\"9007199254740992\")", "BIG.of(\"9007199254740993\")", false),
                ).forEach { (left, right, expected) ->
                    assertEquals(expected, eval("$name.of($left$offset) == $name.of($right$offset)", apiVersion = apiVersion).boolean)
                    assertEquals(!expected, eval("$name.of($left$offset) != $name.of($right$offset)", apiVersion = apiVersion).boolean)
                }
            }
        }
    }

    @Test
    fun timeEqualityClasses() = runTest {
        val times = listOf("INSTANT.of(0)", "OFFSET_TIME.of(0; 0)", "LOCAL_TIME.of(0)")
        times.forEachIndexed { index, left ->
            times.forEachIndexed { otherIndex, right ->
                assertEquals(index == otherIndex, eval("$left == $right").boolean)
                assertEquals(index != otherIndex, eval("$left != $right").boolean)
            }
            listOf("NULL", "0", "\"1970-01-01T00:00:00Z\"", "{}", "INSTANT", "OFFSET_TIME", "LOCAL_TIME").forEach { right ->
                assertEquals(false, eval("$left == $right").boolean)
                assertEquals(false, eval("$right == $left").boolean)
                assertEquals(true, eval("$left != $right").boolean)
            }
        }
    }

    @Test
    fun timeEqualityOffset() = runTest {
        assertEquals(false, eval("OFFSET_TIME.of(0; 0) == OFFSET_TIME.of(0; 3600)").boolean)
        assertEquals(false, eval("OFFSET_TIME.of(0; 0) == OFFSET_TIME.of(-3600; 3600)").boolean)
        assertEquals(true, eval("OFFSET_TIME.of(0; 0) != OFFSET_TIME.of(0; 3600)").boolean)
    }

    @Test
    fun timeEqualityFactories() = runTest {
        listOf(
            Triple("INSTANT", "946652400; 123456789", "1999-12-31T15:00:00.123456789Z"),
            Triple("OFFSET_TIME", "946652400; 123456789; 32400", "2000-01-01T00:00:00.123456789+09:00"),
            Triple("LOCAL_TIME", "946684800; 123456789", "2000-01-01T00:00:00.123456789"),
        ).forEach { (name, arguments, text) ->
            """
                a := $name.of($arguments)
                b := $name.parse("$text")
                c := $name.now()
                [a == b, b == c, a == c]
            """.let { assertEquals("[TRUE;TRUE;TRUE]", eval(it, ioContext = ioContext).array()) }
        }
    }

    @Test
    fun timeEqualityProperties() = runTest {
        listOf("INSTANT", "OFFSET_TIME", "LOCAL_TIME").forEach { name ->
            val offset = if (name == "OFFSET_TIME") "; 0" else ""
            val offsetProperty = if (name == "OFFSET_TIME") "; _offsetSeconds: 0" else ""
            """
                a := $name.of(0$offset)
                b := $name.of(0$offset)
                a.item = 123
                b.item = 456
                same := a == b
                b._nanosecondsOfSecond = 1
                [same, a == b, a != b]
            """.let { assertEquals("[TRUE;FALSE;TRUE]", eval(it).array()) }

            """
                a := $name.of(0$offset)
                Sub := $name{}
                b := Sub{_epochSeconds: BIG.of(0); _nanosecondsOfSecond: 0$offsetProperty}
                c := Sub{_epochSeconds: BIG.of(0); _nanosecondsOfSecond: 0$offsetProperty}
                [a == b, b == a, b == c]
            """.let { assertEquals("[FALSE;FALSE;TRUE]", eval(it).array()) }
        }
    }

    @Test
    fun instantString() = runTest {
        listOf(
            Pair(Instant.fromEpochSeconds(0), "1970-01-01T00:00:00Z"),
            Pair(Instant.fromEpochSeconds(946652400), "1999-12-31T15:00:00Z"),
            Pair(Instant.fromEpochSeconds(946652400, 123456789), "1999-12-31T15:00:00.123456789Z"),
            Pair(Instant.fromEpochSeconds(0, 1), "1970-01-01T00:00:00.000000001Z"),
            Pair(Instant.fromEpochSeconds(0, 1_000_000), "1970-01-01T00:00:00.001Z"),
            Pair(Instant.fromEpochSeconds(0, 120_000_000), "1970-01-01T00:00:00.120Z"),
            Pair(Instant.fromEpochSeconds(0, 123_456_000), "1970-01-01T00:00:00.123456Z"),
            Pair(Instant.fromEpochSeconds(-1), "1969-12-31T23:59:59Z"),
            Pair(Instant.fromEpochSeconds(-1, 500_000_000), "1969-12-31T23:59:59.500Z"),
            Pair(Instant.fromEpochSeconds(-2, 500_000_000), "1969-12-31T23:59:58.500Z"),
            Pair(Instant.fromEpochSeconds(-1, 1), "1969-12-31T23:59:59.000000001Z"),
            Pair(Instant.fromEpochSeconds(-1, 999_999_999), "1969-12-31T23:59:59.999999999Z"),
        ).forEach { (instant, expected) ->
            val value = eval("INSTANT{_epochSeconds: BIG.of(\"${instant.epochSeconds}\"); _nanosecondsOfSecond: ${instant.nanosecondsOfSecond}}", ioContext = ioContext)
            assertEquals(expected, value.toFluoriteString(null).value)
        }
        assertEquals("1999-12-31T15:00:00.123456789Z", eval("INSTANT.now().&", ioContext = ioContext).string)
        assertTrue(eval("x := INSTANT.now(); &x == x.&", ioContext = ioContext).boolean)
    }

    @Test
    fun timeString() = runTest {
        listOf(
            Pair(0, ""),
            Pair(1_000_000, ".001"),
            Pair(100_000_000, ".100"),
            Pair(120_000_000, ".120"),
            Pair(123_000_000, ".123"),
            Pair(1_000, ".000001"),
            Pair(123_400_000, ".123400"),
            Pair(123_450_000, ".123450"),
            Pair(123_456_000, ".123456"),
            Pair(123_456_700, ".123456700"),
            Pair(123_456_780, ".123456780"),
            Pair(123_456_789, ".123456789"),
            Pair(1, ".000000001"),
        ).forEach { (nanoseconds, fraction) ->
            val instant = eval("INSTANT{_epochSeconds: BIG.of(946684800); _nanosecondsOfSecond: $nanoseconds}", ioContext = ioContext)
            assertEquals("2000-01-01T00:00:00${fraction}Z", instant.toFluoriteString(null).value)
            val offsetTime = eval("OFFSET_TIME{_epochSeconds: BIG.of(946652400); _nanosecondsOfSecond: $nanoseconds; _offsetSeconds: 32400}", ioContext = ioContext)
            assertEquals("2000-01-01T00:00:00${fraction}+09:00", offsetTime.toFluoriteString(null).value)
            val localTime = eval("LOCAL_TIME{_epochSeconds: BIG.of(946684800); _nanosecondsOfSecond: $nanoseconds}", ioContext = ioContext)
            assertEquals("2000-01-01T00:00:00$fraction", localTime.toFluoriteString(null).value)
        }

        assertEquals("1970-01-01T00:00:00Z", eval("OFFSET_TIME{_epochSeconds: BIG.of(0); _nanosecondsOfSecond: 0; _offsetSeconds: 0}.&", ioContext = ioContext).string)
        assertEquals("1969-12-31T20:30:00-03:30", eval("OFFSET_TIME{_epochSeconds: BIG.of(0); _nanosecondsOfSecond: 0; _offsetSeconds: -12600}.&", ioContext = ioContext).string)
        assertEquals("1970-01-01T05:45:00+05:45", eval("OFFSET_TIME{_epochSeconds: BIG.of(0); _nanosecondsOfSecond: 0; _offsetSeconds: 20700}.&", ioContext = ioContext).string)
        assertEquals("1970-01-01T00:00:30+00:00:30", eval("OFFSET_TIME{_epochSeconds: BIG.of(0); _nanosecondsOfSecond: 0; _offsetSeconds: 30}.&", ioContext = ioContext).string)
        assertEquals("2000-02-29T12:34:56.000000001", eval("LOCAL_TIME{_epochSeconds: BIG.of(951827696); _nanosecondsOfSecond: 1}.&", ioContext = ioContext).string)

        assertEquals("2000-01-01T00:00:00.123456789+09:00", eval("OFFSET_TIME.now().&", ioContext = ioContext).string)
        assertEquals("2000-01-01T00:00:00.123456789", eval("LOCAL_TIME.now().&", ioContext = ioContext).string)
        assertTrue(eval("x := OFFSET_TIME.now(); &x == x.&", ioContext = ioContext).boolean)
        assertTrue(eval("x := LOCAL_TIME.now(); &x == x.&", ioContext = ioContext).boolean)
    }

    @Test
    fun weekdayConstants() = runTest {
        RuntimeContext.SUPPORTED_API_VERSIONS.forEach { apiVersion ->
            val constants = eval("[MONDAY; TUESDAY; WEDNESDAY; THURSDAY; FRIDAY; SATURDAY; SUNDAY]", apiVersion = apiVersion) as FluoriteArray
            assertEquals((1..7).toList(), constants.values.map { it.int })
        }
    }

    @Test
    fun timeConversions() = runTest {
        RuntimeContext.SUPPORTED_API_VERSIONS.forEach { apiVersion ->
            listOf(
                Pair("INSTANT.of(0; 123_456_789)::toLocalTime(3600)", "LOCAL_TIME.of(3600; 123_456_789)"),
                Pair("INSTANT.of(1_700_000_000; 1)::toOffsetTime(3600)", "OFFSET_TIME.of(1_700_000_000; 1; 3600)"),
                Pair("LOCAL_TIME.of(0; 123_456_789)::toInstant(3600)", "INSTANT.of(-3600; 123_456_789)"),
                Pair("LOCAL_TIME.of(0; 123_456_789)::toOffsetTime(3600)", "OFFSET_TIME.of(-3600; 123_456_789; 3600)"),
                Pair("OFFSET_TIME.of(0; 123_456_789; 3600)::toInstant()", "INSTANT.of(0; 123_456_789)"),
                Pair("OFFSET_TIME.of(0; 123_456_789; 3600)::toLocalTime(-12_600)", "LOCAL_TIME.of(-12_600; 123_456_789)"),
                Pair("INSTANT.of(0)::toOffsetTime(3600.5)", "OFFSET_TIME.of(0; 3601)"),
            ).forEach { (src, expected) ->
                assertTrue(eval("$src == $expected", apiVersion = apiVersion).boolean, src)
            }

            listOf(
                Pair("INSTANT.of(0)", "toInstant"),
                Pair("LOCAL_TIME.of(0)", "toLocalTime"),
                Pair("OFFSET_TIME.of(0; 3600)", "toOffsetTime"),
            ).forEach { (src, method) ->
                assertTrue(eval("time := $src; time === time::$method()", apiVersion = apiVersion).boolean, src)
            }
        }
    }

    @Test
    fun timeConversionErrors() = runTest {
        listOf(
            "INSTANT.of(0)::toLocalTime()",
            "INSTANT.of(0)::toInstant(0)",
            """LOCAL_TIME.of(0)::toInstant("0")""",
            "OFFSET_TIME.of(0; 3600)::toLocalTime()",
            "OFFSET_TIME.of(0; 3600)::toInstant(0)",
        ).forEach { src ->
            assertFailsWith<FluoriteException> { eval(src) }
        }
        assertFailsWith<IllegalArgumentException> { eval("LOCAL_TIME.of(0)::toInstant(64801)") }
    }

    @Test
    fun timeComponents() = runTest {
        RuntimeContext.SUPPORTED_API_VERSIONS.forEach { apiVersion ->
            listOf(
                Pair("INSTANT.parse(\"2001-02-03T04:05:06.987654321\")", listOf(2001, 2, 3, 6, 4, 5, 6, 987_654_321)),
                Pair("OFFSET_TIME.parse(\"2001-02-03T04:05:06.007008009+07:00\")", listOf(2001, 2, 3, 6, 4, 5, 6, 7_008_009)),
                Pair("LOCAL_TIME.parse(\"2001-02-03T04:05:06.999999999\")", listOf(2001, 2, 3, 6, 4, 5, 6, 999_999_999)),
                Pair("LOCAL_TIME.parse(\"2001-02-04T04:05:06\")", listOf(2001, 2, 4, 7, 4, 5, 6, 0)),
                Pair("LOCAL_TIME.parse(\"2001-02-05T04:05:06\")", listOf(2001, 2, 5, 1, 4, 5, 6, 0)),
                Pair("LOCAL_TIME.parse(\"2024-02-29T04:05:06\")", listOf(2024, 2, 29, 4, 4, 5, 6, 0)),
                Pair("INSTANT.now()", listOf(1999, 12, 31, 5, 15, 0, 0, 123_456_789)),
                Pair("OFFSET_TIME.now()", listOf(2000, 1, 1, 6, 0, 0, 0, 123_456_789)),
                Pair("LOCAL_TIME.now()", listOf(2000, 1, 1, 6, 0, 0, 0, 123_456_789)),
                Pair("INSTANT.of(0)", listOf(1970, 1, 1, 4, 0, 0, 0, 0)),
                Pair("INSTANT.of(-1)", listOf(1969, 12, 31, 3, 23, 59, 59, 0)),
                Pair("INSTANT.of(0; -1)", listOf(1969, 12, 31, 3, 23, 59, 59, 999_999_999)),
                Pair("OFFSET_TIME.of(0; 3600)", listOf(1970, 1, 1, 4, 1, 0, 0, 0)),
                Pair("OFFSET_TIME.of(0; -3600)", listOf(1969, 12, 31, 3, 23, 0, 0, 0)),
                Pair("OFFSET_TIME.of(0; 3661)", listOf(1970, 1, 1, 4, 1, 1, 1, 0)),
                Pair("OFFSET_TIME.of(0; -1)", listOf(1969, 12, 31, 3, 23, 59, 59, 0)),
                Pair("OFFSET_TIME.of(-1; 1)", listOf(1970, 1, 1, 4, 0, 0, 0, 0)),
                Pair("OFFSET_TIME.of(86399; 1)", listOf(1970, 1, 2, 5, 0, 0, 0, 0)),
                Pair("LOCAL_TIME.of(0)", listOf(1970, 1, 1, 4, 0, 0, 0, 0)),
                Pair("LOCAL_TIME.of(-1)", listOf(1969, 12, 31, 3, 23, 59, 59, 0)),
            ).forEach { (src, expected) ->
                val components = eval(
                    "time := $src; [time.year; time.month; time.day; time.dayOfWeek; time.hour; time.minute; time.second; time.nanosecond]",
                    ioContext = ioContext,
                    apiVersion = apiVersion,
                ) as FluoriteArray
                assertEquals(expected, components.values.map { it.int })
            }
        }
    }

    @Test
    fun timeEpochProperties() = runTest {
        RuntimeContext.SUPPORTED_API_VERSIONS.forEach { apiVersion ->
            listOf(
                Pair("INSTANT.of(0)", listOf("0", "0", "0")),
                Pair("INSTANT.of(0; -1)", listOf("-1", "-1", "-1")),
                Pair("INSTANT.of(-1; 123_456_789)", listOf("-1", "-877", "-876543211")),
                Pair("OFFSET_TIME.of(-1; 123_456_789; 3600)", listOf("-1", "-877", "-876543211")),
                Pair("INSTANT.parse(\"2038-01-19T03:14:08.007008009Z\")", listOf("2147483648", "2147483648007", "2147483648007008009")),
                Pair("OFFSET_TIME.parse(\"2038-01-18T22:14:08.007008009-05:00\")", listOf("2147483648", "2147483648007", "2147483648007008009")),
                Pair("INSTANT.parse(\"3000-01-01T00:00:00Z\")", listOf("32503680000", "32503680000000", "32503680000000000000")),
            ).forEach { (src, expected) ->
                val components = eval(
                    "time := $src; [time.epochSeconds; time.epochMilliseconds; time.epochNanoseconds]",
                    apiVersion = apiVersion,
                ) as FluoriteArray
                assertEquals(expected, components.values.map { it.big.toString() })
            }

            listOf("epochSeconds", "epochMilliseconds", "epochNanoseconds").forEach { key ->
                assertFailsWith<FluoriteException> { eval("LOCAL_TIME.of(0).$key", apiVersion = apiVersion) }
            }
        }
    }

    @Test
    fun timeNumericConversion() = runTest {
        RuntimeContext.SUPPORTED_API_VERSIONS.forEach { apiVersion ->
            listOf(
                Pair("+INSTANT.of(0)", 0.0),
                Pair("+INSTANT.of(10; 125_000_000)", 10.125),
                Pair("+OFFSET_TIME.of(10; 125_000_000; 3600)", 10.125),
                Pair("+OFFSET_TIME.parse(\"1970-01-01T01:00:10.125+01:00\")", 10.125),
                Pair("+LOCAL_TIME.parse(\"1970-01-01T00:00:10.125\")", 10.125),
                Pair("TO_NUMBER(LOCAL_TIME.of(10.125))", 10.125),
                Pair("+INSTANT.of(0; -1)", -1.0e-9),
                Pair("+INSTANT.of(1_700_000_000; 100)", 1_700_000_000.0),
            ).forEach { (src, expected) ->
                assertEquals(expected, eval(src, apiVersion = apiVersion).double)
            }
        }
    }

    @Test
    fun timeComponentCache() = runTest {
        listOf("INSTANT", "OFFSET_TIME", "LOCAL_TIME").forEach { name ->
            val offset = if (name == "OFFSET_TIME") "; 0" else ""
            withEvaluator(UnsupportedIoContext()) { context, evaluator ->
                evaluator.defineMounts(context.run { createCommonMounts() })
                val time = evaluator.get("time := $name.of(3723; 7_008_009$offset); time") as FluoriteObject
                listOf(
                    "year" to 1970,
                    "month" to 1,
                    "day" to 1,
                    "dayOfWeek" to 4,
                    "hour" to 1,
                    "minute" to 2,
                    "second" to 3,
                    "nanosecond" to 7_008_009,
                ).forEach { (key, expected) ->
                    assertFalse(time.map.containsKey(key))
                    val component = evaluator.get("time.$key")
                    assertEquals(expected, component.int)
                    assertSame(component, time.map[key])
                    assertSame(component, evaluator.get("time.$key"))

                    evaluator.get("time -= \"$key\"")
                    assertFalse(time.map.containsKey(key))
                    val recalculated = evaluator.get("time.$key")
                    assertEquals(expected, recalculated.int)
                    assertSame(recalculated, time.map[key])
                }
            }
        }
    }

    @Test
    fun timeComponentExistingEntries() = runTest {
        listOf("INSTANT", "OFFSET_TIME", "LOCAL_TIME").forEach { name ->
            listOf("year", "month", "day", "dayOfWeek", "hour", "minute", "second", "nanosecond").forEach { key ->
                assertEquals(99, eval("$name{$key: 99}.$key").int)
                assertTrue(eval("$name{$key: NULL}.$key == NULL").boolean)
                assertEquals(12, eval("time := $name{}; time.$key = 12; time.$key").int)
            }
            val offset = if (name == "OFFSET_TIME") "; 0" else ""
            assertFailsWith<FluoriteException> { eval("$name.of(0$offset).unknown") }
            assertEquals(7, eval("$name{item: 7}.item").int)
        }
    }

    @Test
    fun timeProperties() = runTest {
        listOf("INSTANT", "OFFSET_TIME", "LOCAL_TIME").forEach { name ->
            assertTrue(eval("$name.now()._epochSeconds ?= BIG", ioContext = ioContext).boolean)
            assertTrue(eval("$name.now()._nanosecondsOfSecond ?= INT", ioContext = ioContext).boolean)
        }
        assertTrue(eval("OFFSET_TIME.now()._offsetSeconds ?= INT", ioContext = ioContext).boolean)
        assertEquals("1970-01-01T00:00:00.500Z", eval("x := INSTANT.now(); x.&; x._epochSeconds = BIG.of(0); x._nanosecondsOfSecond = 500000000; x.&", ioContext = ioContext).string)
        assertEquals("1970-01-01T09:00:00.500+09:00", eval("x := OFFSET_TIME.now(); x.&; x._epochSeconds = BIG.of(0); x._nanosecondsOfSecond = 500000000; x._offsetSeconds = 32400; x.&", ioContext = ioContext).string)
        assertEquals("1970-01-01T00:00:00.500", eval("x := LOCAL_TIME.now(); x.&; x._epochSeconds = BIG.of(0); x._nanosecondsOfSecond = 500000000; x.&", ioContext = ioContext).string)
    }

}

private fun FluoriteObject.toInstant() = Instant.fromEpochSeconds(
    (this.map["_epochSeconds"] as FluoriteBig).value.longValue(true),
    (this.map["_nanosecondsOfSecond"] as FluoriteInt).value,
)
