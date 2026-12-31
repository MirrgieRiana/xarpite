package mirrg.xarpite.operations

import mirrg.xarpite.ConstantMount
import mirrg.xarpite.Environment
import mirrg.xarpite.Label
import mirrg.xarpite.LocalVariable
import mirrg.xarpite.Mount
import mirrg.xarpite.compilers.objects.FluoriteObject
import mirrg.xarpite.compilers.objects.consume
import mirrg.xarpite.compilers.objects.toFluoriteValue
import kotlin.coroutines.cancellation.CancellationException

class GetterRunner(private val getter: Getter) : Runner {
    override suspend fun evaluate(env: Environment) {
        getter.evaluate(env).consume()
    }

    override val code get() = "GetterRunner[${getter.code}]"
}

class AssignmentRunner(private val setter: Setter, private val getter: Getter) : Runner {
    override suspend fun evaluate(env: Environment) {
        val left = setter.evaluate(env)
        val right = getter.evaluate(env)
        left(right)
    }

    override val code get() = "AssignmentRunner[${setter.code};${getter.code}]"
}

class TryCatchWithVariableRunner(private val leftRunners: List<Runner>, private val newFrameIndex: Int, private val argumentVariableIndex: Int, private val rightRunners: List<Runner>) : Runner {
    override suspend fun evaluate(env: Environment) {
        try {
            leftRunners.forEach {
                it.evaluate(env)
            }
        } catch (e: Returner) {
            throw e
        } catch (e: CancellationException) {
            throw e
        } catch (e: Throwable) {
            val newEnv = Environment(env.context, env, 1, 0)
            newEnv.variableTable[newFrameIndex][argumentVariableIndex] = LocalVariable(e.toFluoriteValue())
            rightRunners.forEach {
                it.evaluate(newEnv)
            }
        }
    }

    override val code get() = "TryCatchWithVariableRunner[${leftRunners.code};$newFrameIndex;$argumentVariableIndex;${rightRunners.code}]"
}

class TryCatchRunner(private val leftRunners: List<Runner>, private val rightRunners: List<Runner>) : Runner {
    override suspend fun evaluate(env: Environment) {
        try {
            leftRunners.forEach {
                it.evaluate(env)
            }
        } catch (e: Returner) {
            throw e
        } catch (e: CancellationException) {
            throw e
        } catch (_: Throwable) {
            rightRunners.forEach {
                it.evaluate(env)
            }
        }
    }

    override val code get() = "TryCatchRunner[${leftRunners.code};${rightRunners.code}]"
}

class LabelRunner(
    private val frameIndex: Int,
    private val variableIndex: Int,
    private val name: String,
    private val variableCount: Int,
    private val mountCount: Int,
    private val runners: List<Runner>,
) : Runner {
    override suspend fun evaluate(env: Environment) {
        val label = Label(name)
        val newEnv = Environment(env.context, env, variableCount, mountCount)
        newEnv.variableTable[frameIndex][variableIndex] = label
        try {
            runners.forEach {
                it.evaluate(newEnv)
            }
        } catch (returner: Returner) {
            if (returner.label === label) {
                val value = returner.value
                Returner.recycle(returner)
                value.consume()
            } else {
                throw returner
            }
        }
    }

    override val code get() = "LabelRunner[$frameIndex;$variableIndex;$name;$variableCount;$mountCount;${runners.code}]"
}

class MountRunner(private val frameIndex: Int, private val mountIndex: Int, private val getter: Getter) : Runner {
    override suspend fun evaluate(env: Environment) {
        env.mountTable[frameIndex][mountIndex] = (getter.evaluate(env) as FluoriteObject).map.mapValues { ConstantMount(it.value) }.toMap()
    }

    override val code get() = "MountRunner[$frameIndex;$mountIndex;${getter.code}]"
}

class BuiltinMountRunner(private val frameIndex: Int, private val mountIndex: Int, private val entries: Map<String, Mount>) : Runner {
    override suspend fun evaluate(env: Environment) {
        env.mountTable[frameIndex][mountIndex] = entries
    }

    override val code get() = "BuiltinMountRunner[$frameIndex;$mountIndex;{${entries.keys.sorted().joinToString { it }}}]"
}
