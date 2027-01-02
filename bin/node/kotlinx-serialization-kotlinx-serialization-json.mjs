import {
  EmptySerializersModule991ju6pz9b79 as EmptySerializersModule,
  Decoder23nde051s631g as Decoder,
  CompositeDecoder2tzm7wpwkr0og as CompositeDecoder,
  SerializerFactory1qv9hivitncuv as SerializerFactory,
  serializer1x79l67jvwntn as serializer,
  InlinePrimitiveDescriptor3i6ccn1a4fw94 as InlinePrimitiveDescriptor,
  SEALED_getInstance1vxvpfzfxmg5m as SEALED_getInstance,
  buildSerialDescriptor2873qmkp8r2ib as buildSerialDescriptor,
  KSerializerzf77vz1967fq as KSerializer,
  STRING_getInstance2dgfp43qdvxn4 as STRING_getInstance,
  ENUM_getInstance2btpo8dvnibj3 as ENUM_getInstance,
  PrimitiveSerialDescriptor3egfp53lutxj2 as PrimitiveSerialDescriptor,
  serializer2lw83vwvpnyms as serializer_0,
  MapSerializer11kmegt3g5c1g as MapSerializer,
  SerialDescriptor2pelqekb5ic3a as SerialDescriptor,
  ListSerializer1hxuk9dx5n9du as ListSerializer,
  get_isNullable36pbikm8xb7bz as get_isNullable,
  get_isInline5x26qrhi9qs6 as get_isInline,
  get_annotationshjxdbdcl8kmv as get_annotations,
  Encoderqvmrpqtq8hnu as Encoder,
  ElementMarker33ojvsajwmzts as ElementMarker,
  SerializationExceptioneqrdve3ts2n9 as SerializationException,
  SerializationException_init_$Init$34gro45mfrpoa as SerializationException_init_$Init$,
  SerializationException_init_$Create$2gf2fbfh3gfxm as SerializationException_init_$Create$,
  CLASS_getInstance3v12utpo53nyi as CLASS_getInstance,
  LIST_getInstance1utapkkkw66ts as LIST_getInstance,
  CONTEXTUAL_getInstancelbs8qycmp7lg as CONTEXTUAL_getInstance,
  PolymorphicKindla9gurooefwb as PolymorphicKind,
  PrimitiveKindndgbuh6is7ze as PrimitiveKind,
  MAP_getInstanceoecfbvb4e1b6 as MAP_getInstance,
  ENUMlmq49cvwy4ow as ENUM,
  contextual3hpp1gupsu4al as contextual,
  SerializersModuleCollector3dddz14wd7brg as SerializersModuleCollector,
  SealedClassSerializeriwipiibk55zc as SealedClassSerializer,
  jsonCachedSerialNameslxufy2gu43jt as jsonCachedSerialNames,
  AbstractDecoder35guh02ubh2hm as AbstractDecoder,
  AbstractPolymorphicSerializer1ccxwp48nfy58 as AbstractPolymorphicSerializer,
  DeserializationStrategy1z3z5pj9f7zc8 as DeserializationStrategy,
  findPolymorphicSerializer1nm87hvemahcj as findPolymorphicSerializer,
  MissingFieldException24tqif29emcmi as MissingFieldException,
  AbstractEncoder2gxtu3xmy3f8j as AbstractEncoder,
  OBJECT_getInstance1yzfkijr6copj as OBJECT_getInstance,
  findPolymorphicSerializerk638ixyjovk5 as findPolymorphicSerializer_0,
  SerializationStrategyh6ouydnm6hci as SerializationStrategy,
  serializer3ikrxnm8b29d6 as serializer_1,
  serializer36584sjyg5661 as serializer_2,
  serializer1q7c5q67ysppr as serializer_3,
  NamedValueDecoderzk26ztf92xbq as NamedValueDecoder,
  getContextualDescriptor2n1gf3b895yb8 as getContextualDescriptor,
} from './kotlinx-serialization-kotlinx-serialization-core.mjs';
import {
  protoOf180f3jzyo7rfj as protoOf,
  initMetadataForObject1cxne3s9w65el as initMetadataForObject,
  VOID3gxj6tk5isa35 as VOID,
  Unit_instance28fytmsmm6r23 as Unit_instance,
  initMetadataForClassbxx6q50dy2s7 as initMetadataForClass,
  toString1pkumu07cwy4m as toString,
  IllegalArgumentException_init_$Create$1j1aj36nbo0wg as IllegalArgumentException_init_$Create$,
  charSequenceLength3278n89t01tmv as charSequenceLength,
  charSequenceGet1vxk1y5n17t1z as charSequenceGet,
  _Char___init__impl__6a9atx1csff5kwtduxl as _Char___init__impl__6a9atx,
  equals2au1ep9vhcato as equals,
  toString30pk9tzaqopn as toString_0,
  Enum3alwj03lh1n41 as Enum,
  initMetadataForInterface1egvbzx539z91 as initMetadataForInterface,
  initMetadataForCompanion1wyw17z38v6ac as initMetadataForCompanion,
  StringBuilder_init_$Create$322n630qt3r8c as StringBuilder_init_$Create$,
  hashCodeq5arwsb9dgti as hashCode,
  joinToString1cxrrlmo0chqs as joinToString,
  THROW_CCE2g6jy02ryeudk as THROW_CCE,
  KtMap140uvy3s5zad8 as KtMap,
  KtList3hktaavzmj137 as KtList,
  getKClassFromExpression348iqjl4fnx2f as getKClassFromExpression,
  getBooleanHashCode1bbj3u6b3v0a7 as getBooleanHashCode,
  getStringHashCode26igk1bx568vk as getStringHashCode,
  toDouble1kn912gjoizjp as toDouble,
  StringCompanionObject_instance3sox3h548pjra as StringCompanionObject_instance,
  noWhenBranchMatchedException2a6r7ubxgky5j as noWhenBranchMatchedException,
  toLongOrNullutqivezb0wx1 as toLongOrNull,
  toULongOrNullojoyxi0i9tgj as toULongOrNull,
  ULong3f9k7s38t3rfp as ULong,
  Companion_getInstance3sq3iu5mj6qnr as Companion_getInstance,
  _ULong___get_data__impl__fggpzb3nuonax14svlz as _ULong___get_data__impl__fggpzb,
  toDoubleOrNullkxwozihadygj as toDoubleOrNull,
  toBooleanStrictOrNull2j0md398tkvbj as toBooleanStrictOrNull,
  isInterface3d6p8outrmvmk as isInterface,
  IllegalStateException_init_$Create$2429fvs1h56dm as IllegalStateException_init_$Create$,
  KProperty1ca4yb4wlo496 as KProperty1,
  getPropertyCallableRef3hckxc0xueiaj as getPropertyCallableRef,
  lazy2hsh8ze7j6ikd as lazy,
  fromInt1lka3ktyu79a4 as fromInt,
  _UInt___init__impl__l7qpdl3eewek7byy9h9 as _UInt___init__impl__l7qpdl,
  UInt__toString_impl_dbgl211y5918yopqyzq as UInt__toString_impl_dbgl21,
  _ULong___init__impl__c78o9k2ace6d5rqjy3k as _ULong___init__impl__c78o9k,
  ULong__toString_impl_f9au7k2d1ziqe8sg5kj as ULong__toString_impl_f9au7k,
  _UByte___init__impl__g9hnc418b8pq346rvu4 as _UByte___init__impl__g9hnc4,
  UByte__toString_impl_v72jg29gpkfdk52uly as UByte__toString_impl_v72jg,
  _UShort___init__impl__jigrne3qim87o3qpsbl as _UShort___init__impl__jigrne,
  UShort__toString_impl_edaoee770kqykt9las as UShort__toString_impl_edaoee,
  captureStack1fzi4aczwc4hg as captureStack,
  charSequenceSubSequence1iwpdba8s3jc7 as charSequenceSubSequence,
  coerceAtLeast2bkz8m9ik7hep as coerceAtLeast,
  coerceAtMost322komnqp70ag as coerceAtMost,
  Collection1k04j3hzsbod0 as Collection,
  LinkedHashMap_init_$Create$3t495nfs82xn as LinkedHashMap_init_$Create$,
  ArrayList_init_$Create$1jemgvhi5v0js as ArrayList_init_$Create$,
  singleOrNullrknfaxokm1sl as singleOrNull,
  emptyMapr06gerzljqtm as emptyMap,
  getValue48kllevslyh6 as getValue,
  copyOf2ng0t8oizk6it as copyOf,
  arrayCopytctsywo3h7gj as arrayCopy,
  DeepRecursiveFunction3r49v8igsve1g as DeepRecursiveFunction,
  invoke246lvi6tzooz1 as invoke,
  CoroutineImpl2sn3kjnwmfr10 as CoroutineImpl,
  DeepRecursiveScope1pqaydvh4vdcu as DeepRecursiveScope,
  Unitkvevlwgzwiuc as Unit,
  get_COROUTINE_SUSPENDED3ujt3p13qm4iy as get_COROUTINE_SUSPENDED,
  initMetadataForLambda3af3he42mmnh as initMetadataForLambda,
  initMetadataForCoroutine1i7lbatuf5bnt as initMetadataForCoroutine,
  getKClass3t8tygqu4lcxf as getKClass,
  ensureNotNull1e947j3ixpazm as ensureNotNull,
  substringBefore3n7kj60w69hju as substringBefore,
  removeSuffix3d61x5lsuvuho as removeSuffix,
  substringAfter1hku067gwr5ve as substringAfter,
  contains3ue2qo8xhmpf1 as contains,
  plus17rl43at52ays as plus,
  convertToByte1epqhkuyxuz5a as convertToByte,
  equalsLong28bsrfhwvd686 as equalsLong,
  convertToShortvtefcftm709c as convertToShort,
  convertToIntofdoxh9bstof as convertToInt,
  IllegalArgumentException2asla15b5jaob as IllegalArgumentException,
  isFinite1tx0gn65nl9tj as isFinite,
  isFinite2t9l5a275mxm6 as isFinite_0,
  charCodeAt1yspne1d8erbm as charCodeAt,
  toUInt21lx0mz8wkp7c as toUInt,
  _UInt___get_data__impl__f0vqqw3lsr2hwtcnhrf as _UInt___get_data__impl__f0vqqw,
  toULong266mnyksbttkw as toULong,
  toUByteh6p4wmqswkrs as toUByte,
  _UByte___get_data__impl__jof9qrfg5oujomrowy as _UByte___get_data__impl__jof9qr,
  toUShort7yqspfnhrot4 as toUShort,
  _UShort___get_data__impl__g02451ec7jdumy4xob as _UShort___get_data__impl__g0245,
  objectCreate1ve4bgxiu4x98 as objectCreate,
  toString3dhdjl9yf50de as toString_1,
  Companion_getInstance18m03xf6clkk8 as Companion_getInstance_0,
  Companion_getInstance3jsnccejczksw as Companion_getInstance_1,
  Companion_getInstance29d4047m08ot as Companion_getInstance_2,
  setOf45ia9pnfhe90 as setOf,
  Char__toInt_impl_vasixd3jl92hthlhyn7 as Char__toInt_impl_vasixd,
  numberToChar93r9buh19yek as numberToChar,
  equals2v6cggk171b6e as equals_0,
  toByte4i43936u611k as toByte,
  startsWith26w8qjqapeeq6 as startsWith,
  numberRangeToNumber25vse2rgp6rs8 as numberRangeToNumber,
  ClosedRangehokgr73im9z3 as ClosedRange,
  contains2c50nlxg7en7o as contains_0,
  single29ec4rh52687r as single,
  Char19o2r8palgjof as Char,
  emptySetcxexqki71qfa as emptySet,
  plus1ogy4liedzq5j as plus_0,
  toInt2q8uldh7sc951 as toInt,
  toList3jhuyej2anx2q as toList,
  enumEntries20mr21zbe3az4 as enumEntries,
  toNumberlmbpvqo27r53 as toNumber,
  last1vo29oleiqj36 as last,
  removeLast3759euu1xvfa3 as removeLast,
  lastIndexOf2d52xhix5ymjr as lastIndexOf,
  Long2qws0ah9gnpki as Long,
  Char__minus_impl_a2frrh1dka2ec6zg6dk as Char__minus_impl_a2frrh,
  multiply18i3gv3wlmcjg as multiply,
  add85si75olwt6n as add,
  subtract16cg4lfi29fq9 as subtract,
  compare2uud5j30pw5xc as compare,
  numberToLong345n6tb1n1i71 as numberToLong,
  negate12tprdg5pyd5t as negate,
  charArray2ujmm1qusno00 as charArray,
  indexOfwa4w6635jewi as indexOf,
  indexOf1xbs558u7wr52 as indexOf_0,
  substringiqarkczpya5m as substring,
  StringBuilder_init_$Create$39ouzl6b47q8d as StringBuilder_init_$Create$_0,
  HashMap_init_$Create$1du0qgfgs3por as HashMap_init_$Create$,
} from './kotlin-kotlin-stdlib.mjs';
//region block: imports
var imul = Math.imul;
//endregion
//region block: pre-declaration
initMetadataForClass(Json, 'Json');
initMetadataForObject(Default, 'Default', VOID, Json);
initMetadataForClass(JsonBuilder, 'JsonBuilder');
initMetadataForClass(JsonImpl, 'JsonImpl', VOID, Json);
initMetadataForClass(JsonClassDiscriminator, 'JsonClassDiscriminator');
initMetadataForClass(JsonIgnoreUnknownKeys, 'JsonIgnoreUnknownKeys');
initMetadataForClass(JsonNames, 'JsonNames');
initMetadataForClass(JsonConfiguration, 'JsonConfiguration');
initMetadataForClass(ClassDiscriminatorMode, 'ClassDiscriminatorMode', VOID, Enum);
initMetadataForInterface(JsonDecoder, 'JsonDecoder', VOID, VOID, [Decoder, CompositeDecoder]);
initMetadataForCompanion(Companion);
initMetadataForClass(JsonElement, 'JsonElement', VOID, VOID, VOID, VOID, VOID, {0: JsonElementSerializer_getInstance});
initMetadataForCompanion(Companion_0);
initMetadataForClass(JsonPrimitive, 'JsonPrimitive', VOID, JsonElement, VOID, VOID, VOID, {0: JsonPrimitiveSerializer_getInstance});
initMetadataForCompanion(Companion_1);
initMetadataForClass(JsonObject, 'JsonObject', VOID, JsonElement, [JsonElement, KtMap], VOID, VOID, {0: JsonObjectSerializer_getInstance});
initMetadataForCompanion(Companion_2);
initMetadataForClass(JsonArray, 'JsonArray', VOID, JsonElement, [JsonElement, KtList], VOID, VOID, {0: JsonArraySerializer_getInstance});
initMetadataForObject(JsonNull, 'JsonNull', VOID, JsonPrimitive, [JsonPrimitive, SerializerFactory], VOID, VOID, {0: JsonNullSerializer_getInstance});
initMetadataForClass(JsonLiteral, 'JsonLiteral', VOID, JsonPrimitive);
initMetadataForObject(JsonElementSerializer, 'JsonElementSerializer', VOID, VOID, [KSerializer]);
initMetadataForObject(JsonPrimitiveSerializer, 'JsonPrimitiveSerializer', VOID, VOID, [KSerializer]);
initMetadataForObject(JsonNullSerializer, 'JsonNullSerializer', VOID, VOID, [KSerializer]);
initMetadataForObject(JsonLiteralSerializer, 'JsonLiteralSerializer', VOID, VOID, [KSerializer]);
initMetadataForObject(JsonObjectDescriptor, 'JsonObjectDescriptor', VOID, VOID, [SerialDescriptor]);
initMetadataForObject(JsonObjectSerializer, 'JsonObjectSerializer', VOID, VOID, [KSerializer]);
initMetadataForObject(JsonArrayDescriptor, 'JsonArrayDescriptor', VOID, VOID, [SerialDescriptor]);
initMetadataForObject(JsonArraySerializer, 'JsonArraySerializer', VOID, VOID, [KSerializer]);
initMetadataForClass(defer$1, VOID, VOID, VOID, [SerialDescriptor]);
initMetadataForInterface(JsonEncoder, 'JsonEncoder', VOID, VOID, [Encoder]);
initMetadataForClass(Composer, 'Composer');
initMetadataForClass(ComposerForUnsignedNumbers, 'ComposerForUnsignedNumbers', VOID, Composer);
initMetadataForClass(ComposerForUnquotedLiterals, 'ComposerForUnquotedLiterals', VOID, Composer);
initMetadataForClass(ComposerWithPrettyPrint, 'ComposerWithPrettyPrint', VOID, Composer);
initMetadataForClass(JsonElementMarker, 'JsonElementMarker');
initMetadataForClass(JsonException, 'JsonException', VOID, SerializationException);
initMetadataForClass(JsonDecodingException, 'JsonDecodingException', VOID, JsonException);
initMetadataForClass(JsonEncodingException, 'JsonEncodingException', VOID, JsonException);
initMetadataForObject(Tombstone, 'Tombstone');
initMetadataForClass(JsonPath, 'JsonPath', JsonPath);
initMetadataForClass(JsonSerializersModuleValidator, 'JsonSerializersModuleValidator', VOID, VOID, [SerializersModuleCollector]);
initMetadataForLambda(JsonTreeReader$readDeepRecursive$slambda, CoroutineImpl, VOID, [2]);
initMetadataForCoroutine($readObjectCOROUTINE$, CoroutineImpl);
initMetadataForClass(JsonTreeReader, 'JsonTreeReader', VOID, VOID, VOID, [1]);
initMetadataForClass(Key, 'Key', Key);
initMetadataForClass(DescriptorSchemaCache, 'DescriptorSchemaCache', DescriptorSchemaCache);
initMetadataForClass(DiscriminatorHolder, 'DiscriminatorHolder');
initMetadataForClass(StreamingJsonDecoder, 'StreamingJsonDecoder', VOID, AbstractDecoder, [JsonDecoder, AbstractDecoder]);
initMetadataForClass(JsonDecoderForUnsignedTypes, 'JsonDecoderForUnsignedTypes', VOID, AbstractDecoder);
initMetadataForClass(StreamingJsonEncoder, 'StreamingJsonEncoder', VOID, AbstractEncoder, [JsonEncoder, AbstractEncoder]);
initMetadataForClass(AbstractJsonTreeDecoder, 'AbstractJsonTreeDecoder', VOID, NamedValueDecoder, [NamedValueDecoder, JsonDecoder]);
initMetadataForClass(JsonTreeDecoder, 'JsonTreeDecoder', VOID, AbstractJsonTreeDecoder);
initMetadataForClass(JsonTreeListDecoder, 'JsonTreeListDecoder', VOID, AbstractJsonTreeDecoder);
initMetadataForClass(JsonPrimitiveDecoder, 'JsonPrimitiveDecoder', VOID, AbstractJsonTreeDecoder);
initMetadataForClass(JsonTreeMapDecoder, 'JsonTreeMapDecoder', VOID, JsonTreeDecoder);
initMetadataForClass(WriteMode, 'WriteMode', VOID, Enum);
initMetadataForClass(AbstractJsonLexer, 'AbstractJsonLexer');
initMetadataForObject(CharMappings, 'CharMappings');
initMetadataForClass(StringJsonLexer, 'StringJsonLexer', VOID, AbstractJsonLexer);
initMetadataForClass(StringJsonLexerWithComments, 'StringJsonLexerWithComments', VOID, StringJsonLexer);
initMetadataForClass(JsonToStringWriter, 'JsonToStringWriter', JsonToStringWriter);
//endregion
function Default() {
  Default_instance = this;
  Json.call(this, new JsonConfiguration(), EmptySerializersModule());
}
var Default_instance;
function Default_getInstance() {
  if (Default_instance == null)
    new Default();
  return Default_instance;
}
function Json(configuration, serializersModule) {
  Default_getInstance();
  this.o1b_1 = configuration;
  this.p1b_1 = serializersModule;
  this.q1b_1 = new DescriptorSchemaCache();
}
protoOf(Json).fv = function () {
  return this.p1b_1;
};
protoOf(Json).r1b = function (serializer, value) {
  var result = new JsonToStringWriter();
  try {
    encodeByWriter(this, result, serializer, value);
    return result.toString();
  }finally {
    result.u1b();
  }
};
protoOf(Json).s1b = function (deserializer, string) {
  var lexer = StringJsonLexer_0(this, string);
  var input = new StreamingJsonDecoder(this, WriteMode_OBJ_getInstance(), lexer, deserializer.ir(), null);
  var result = input.qu(deserializer);
  lexer.h1c();
  return result;
};
function Json_0(from, builderAction) {
  from = from === VOID ? Default_getInstance() : from;
  var builder = new JsonBuilder(from);
  builderAction(builder);
  var conf = builder.a1d();
  return new JsonImpl(conf, builder.z1c_1);
}
function JsonBuilder(json) {
  this.i1c_1 = json.o1b_1.b1d_1;
  this.j1c_1 = json.o1b_1.g1d_1;
  this.k1c_1 = json.o1b_1.c1d_1;
  this.l1c_1 = json.o1b_1.d1d_1;
  this.m1c_1 = json.o1b_1.f1d_1;
  this.n1c_1 = json.o1b_1.h1d_1;
  this.o1c_1 = json.o1b_1.i1d_1;
  this.p1c_1 = json.o1b_1.k1d_1;
  this.q1c_1 = json.o1b_1.r1d_1;
  this.r1c_1 = json.o1b_1.m1d_1;
  this.s1c_1 = json.o1b_1.n1d_1;
  this.t1c_1 = json.o1b_1.o1d_1;
  this.u1c_1 = json.o1b_1.p1d_1;
  this.v1c_1 = json.o1b_1.q1d_1;
  this.w1c_1 = json.o1b_1.l1d_1;
  this.x1c_1 = json.o1b_1.e1d_1;
  this.y1c_1 = json.o1b_1.j1d_1;
  this.z1c_1 = json.fv();
}
protoOf(JsonBuilder).a1d = function () {
  if (this.y1c_1) {
    // Inline function 'kotlin.require' call
    if (!(this.p1c_1 === 'type')) {
      var message = 'Class discriminator should not be specified when array polymorphism is specified';
      throw IllegalArgumentException_init_$Create$(toString(message));
    }
    // Inline function 'kotlin.require' call
    if (!this.q1c_1.equals(ClassDiscriminatorMode_POLYMORPHIC_getInstance())) {
      var message_0 = 'useArrayPolymorphism option can only be used if classDiscriminatorMode in a default POLYMORPHIC state.';
      throw IllegalArgumentException_init_$Create$(toString(message_0));
    }
  }
  if (!this.m1c_1) {
    // Inline function 'kotlin.require' call
    if (!(this.n1c_1 === '    ')) {
      var message_1 = 'Indent should not be specified when default printing mode is used';
      throw IllegalArgumentException_init_$Create$(toString(message_1));
    }
  } else if (!(this.n1c_1 === '    ')) {
    var tmp0 = this.n1c_1;
    var tmp$ret$7;
    $l$block: {
      // Inline function 'kotlin.text.all' call
      var inductionVariable = 0;
      while (inductionVariable < charSequenceLength(tmp0)) {
        var element = charSequenceGet(tmp0, inductionVariable);
        inductionVariable = inductionVariable + 1 | 0;
        if (!(element === _Char___init__impl__6a9atx(32) || element === _Char___init__impl__6a9atx(9) || element === _Char___init__impl__6a9atx(13) || element === _Char___init__impl__6a9atx(10))) {
          tmp$ret$7 = false;
          break $l$block;
        }
      }
      tmp$ret$7 = true;
    }
    var allWhitespaces = tmp$ret$7;
    // Inline function 'kotlin.require' call
    if (!allWhitespaces) {
      var message_2 = 'Only whitespace, tab, newline and carriage return are allowed as pretty print symbols. Had ' + this.n1c_1;
      throw IllegalArgumentException_init_$Create$(toString(message_2));
    }
  }
  return new JsonConfiguration(this.i1c_1, this.k1c_1, this.l1c_1, this.x1c_1, this.m1c_1, this.j1c_1, this.n1c_1, this.o1c_1, this.y1c_1, this.p1c_1, this.w1c_1, this.r1c_1, this.s1c_1, this.t1c_1, this.u1c_1, this.v1c_1, this.q1c_1);
};
function validateConfiguration($this) {
  if (equals($this.fv(), EmptySerializersModule()))
    return Unit_instance;
  var collector = new JsonSerializersModuleValidator($this.o1b_1);
  $this.fv().w1a(collector);
}
function JsonImpl(configuration, module_0) {
  Json.call(this, configuration, module_0);
  validateConfiguration(this);
}
function JsonClassDiscriminator() {
}
function JsonIgnoreUnknownKeys() {
}
function JsonNames() {
}
function JsonConfiguration(encodeDefaults, ignoreUnknownKeys, isLenient, allowStructuredMapKeys, prettyPrint, explicitNulls, prettyPrintIndent, coerceInputValues, useArrayPolymorphism, classDiscriminator, allowSpecialFloatingPointValues, useAlternativeNames, namingStrategy, decodeEnumsCaseInsensitive, allowTrailingComma, allowComments, classDiscriminatorMode) {
  encodeDefaults = encodeDefaults === VOID ? false : encodeDefaults;
  ignoreUnknownKeys = ignoreUnknownKeys === VOID ? false : ignoreUnknownKeys;
  isLenient = isLenient === VOID ? false : isLenient;
  allowStructuredMapKeys = allowStructuredMapKeys === VOID ? false : allowStructuredMapKeys;
  prettyPrint = prettyPrint === VOID ? false : prettyPrint;
  explicitNulls = explicitNulls === VOID ? true : explicitNulls;
  prettyPrintIndent = prettyPrintIndent === VOID ? '    ' : prettyPrintIndent;
  coerceInputValues = coerceInputValues === VOID ? false : coerceInputValues;
  useArrayPolymorphism = useArrayPolymorphism === VOID ? false : useArrayPolymorphism;
  classDiscriminator = classDiscriminator === VOID ? 'type' : classDiscriminator;
  allowSpecialFloatingPointValues = allowSpecialFloatingPointValues === VOID ? false : allowSpecialFloatingPointValues;
  useAlternativeNames = useAlternativeNames === VOID ? true : useAlternativeNames;
  namingStrategy = namingStrategy === VOID ? null : namingStrategy;
  decodeEnumsCaseInsensitive = decodeEnumsCaseInsensitive === VOID ? false : decodeEnumsCaseInsensitive;
  allowTrailingComma = allowTrailingComma === VOID ? false : allowTrailingComma;
  allowComments = allowComments === VOID ? false : allowComments;
  classDiscriminatorMode = classDiscriminatorMode === VOID ? ClassDiscriminatorMode_POLYMORPHIC_getInstance() : classDiscriminatorMode;
  this.b1d_1 = encodeDefaults;
  this.c1d_1 = ignoreUnknownKeys;
  this.d1d_1 = isLenient;
  this.e1d_1 = allowStructuredMapKeys;
  this.f1d_1 = prettyPrint;
  this.g1d_1 = explicitNulls;
  this.h1d_1 = prettyPrintIndent;
  this.i1d_1 = coerceInputValues;
  this.j1d_1 = useArrayPolymorphism;
  this.k1d_1 = classDiscriminator;
  this.l1d_1 = allowSpecialFloatingPointValues;
  this.m1d_1 = useAlternativeNames;
  this.n1d_1 = namingStrategy;
  this.o1d_1 = decodeEnumsCaseInsensitive;
  this.p1d_1 = allowTrailingComma;
  this.q1d_1 = allowComments;
  this.r1d_1 = classDiscriminatorMode;
}
protoOf(JsonConfiguration).toString = function () {
  return 'JsonConfiguration(encodeDefaults=' + this.b1d_1 + ', ignoreUnknownKeys=' + this.c1d_1 + ', isLenient=' + this.d1d_1 + ', ' + ('allowStructuredMapKeys=' + this.e1d_1 + ', prettyPrint=' + this.f1d_1 + ', explicitNulls=' + this.g1d_1 + ', ') + ("prettyPrintIndent='" + this.h1d_1 + "', coerceInputValues=" + this.i1d_1 + ', useArrayPolymorphism=' + this.j1d_1 + ', ') + ("classDiscriminator='" + this.k1d_1 + "', allowSpecialFloatingPointValues=" + this.l1d_1 + ', ') + ('useAlternativeNames=' + this.m1d_1 + ', namingStrategy=' + toString_0(this.n1d_1) + ', decodeEnumsCaseInsensitive=' + this.o1d_1 + ', ') + ('allowTrailingComma=' + this.p1d_1 + ', allowComments=' + this.q1d_1 + ', classDiscriminatorMode=' + this.r1d_1.toString() + ')');
};
var ClassDiscriminatorMode_NONE_instance;
var ClassDiscriminatorMode_ALL_JSON_OBJECTS_instance;
var ClassDiscriminatorMode_POLYMORPHIC_instance;
var ClassDiscriminatorMode_entriesInitialized;
function ClassDiscriminatorMode_initEntries() {
  if (ClassDiscriminatorMode_entriesInitialized)
    return Unit_instance;
  ClassDiscriminatorMode_entriesInitialized = true;
  ClassDiscriminatorMode_NONE_instance = new ClassDiscriminatorMode('NONE', 0);
  ClassDiscriminatorMode_ALL_JSON_OBJECTS_instance = new ClassDiscriminatorMode('ALL_JSON_OBJECTS', 1);
  ClassDiscriminatorMode_POLYMORPHIC_instance = new ClassDiscriminatorMode('POLYMORPHIC', 2);
}
function ClassDiscriminatorMode(name, ordinal) {
  Enum.call(this, name, ordinal);
}
function ClassDiscriminatorMode_NONE_getInstance() {
  ClassDiscriminatorMode_initEntries();
  return ClassDiscriminatorMode_NONE_instance;
}
function ClassDiscriminatorMode_POLYMORPHIC_getInstance() {
  ClassDiscriminatorMode_initEntries();
  return ClassDiscriminatorMode_POLYMORPHIC_instance;
}
function JsonDecoder() {
}
function get_jsonUnquotedLiteralDescriptor() {
  _init_properties_JsonElement_kt__7cbdc2();
  return jsonUnquotedLiteralDescriptor;
}
var jsonUnquotedLiteralDescriptor;
function Companion() {
}
var Companion_instance;
function Companion_getInstance_3() {
  return Companion_instance;
}
function JsonElement() {
}
function Companion_0() {
}
var Companion_instance_0;
function Companion_getInstance_4() {
  return Companion_instance_0;
}
function JsonPrimitive() {
  JsonElement.call(this);
}
protoOf(JsonPrimitive).toString = function () {
  return this.v1d();
};
function Companion_1() {
}
var Companion_instance_1;
function Companion_getInstance_5() {
  return Companion_instance_1;
}
function JsonObject$toString$lambda(_destruct__k2r9zo) {
  // Inline function 'kotlin.collections.component1' call
  var k = _destruct__k2r9zo.c2();
  // Inline function 'kotlin.collections.component2' call
  var v = _destruct__k2r9zo.d2();
  // Inline function 'kotlin.text.buildString' call
  // Inline function 'kotlin.apply' call
  var this_0 = StringBuilder_init_$Create$();
  printQuoted(this_0, k);
  this_0.u(_Char___init__impl__6a9atx(58));
  this_0.w(v);
  return this_0.toString();
}
function JsonObject(content) {
  JsonElement.call(this);
  this.w1d_1 = content;
}
protoOf(JsonObject).equals = function (other) {
  return equals(this.w1d_1, other);
};
protoOf(JsonObject).hashCode = function () {
  return hashCode(this.w1d_1);
};
protoOf(JsonObject).toString = function () {
  var tmp = this.w1d_1.b2();
  return joinToString(tmp, ',', '{', '}', VOID, VOID, JsonObject$toString$lambda);
};
protoOf(JsonObject).t = function () {
  return this.w1d_1.t();
};
protoOf(JsonObject).x1d = function (key) {
  return this.w1d_1.k3(key);
};
protoOf(JsonObject).k3 = function (key) {
  if (!(!(key == null) ? typeof key === 'string' : false))
    return false;
  return this.x1d((!(key == null) ? typeof key === 'string' : false) ? key : THROW_CCE());
};
protoOf(JsonObject).if = function (key) {
  return this.w1d_1.m3(key);
};
protoOf(JsonObject).m3 = function (key) {
  if (!(!(key == null) ? typeof key === 'string' : false))
    return null;
  return this.if((!(key == null) ? typeof key === 'string' : false) ? key : THROW_CCE());
};
protoOf(JsonObject).u1 = function () {
  return this.w1d_1.u1();
};
protoOf(JsonObject).i3 = function () {
  return this.w1d_1.i3();
};
protoOf(JsonObject).j3 = function () {
  return this.w1d_1.j3();
};
protoOf(JsonObject).b2 = function () {
  return this.w1d_1.b2();
};
function Companion_2() {
}
var Companion_instance_2;
function Companion_getInstance_6() {
  return Companion_instance_2;
}
function JsonArray(content) {
  JsonElement.call(this);
  this.y1d_1 = content;
}
protoOf(JsonArray).equals = function (other) {
  return equals(this.y1d_1, other);
};
protoOf(JsonArray).hashCode = function () {
  return hashCode(this.y1d_1);
};
protoOf(JsonArray).toString = function () {
  return joinToString(this.y1d_1, ',', '[', ']');
};
protoOf(JsonArray).t = function () {
  return this.y1d_1.t();
};
protoOf(JsonArray).z1d = function (element) {
  return this.y1d_1.a3(element);
};
protoOf(JsonArray).a3 = function (element) {
  if (!(element instanceof JsonElement))
    return false;
  return this.z1d(element instanceof JsonElement ? element : THROW_CCE());
};
protoOf(JsonArray).v = function () {
  return this.y1d_1.v();
};
protoOf(JsonArray).a1e = function (elements) {
  return this.y1d_1.b3(elements);
};
protoOf(JsonArray).b3 = function (elements) {
  return this.a1e(elements);
};
protoOf(JsonArray).v1 = function (index) {
  return this.y1d_1.v1(index);
};
protoOf(JsonArray).b1e = function (element) {
  return this.y1d_1.c3(element);
};
protoOf(JsonArray).c3 = function (element) {
  if (!(element instanceof JsonElement))
    return -1;
  return this.b1e(element instanceof JsonElement ? element : THROW_CCE());
};
protoOf(JsonArray).w1 = function (index) {
  return this.y1d_1.w1(index);
};
protoOf(JsonArray).d3 = function (fromIndex, toIndex) {
  return this.y1d_1.d3(fromIndex, toIndex);
};
protoOf(JsonArray).u1 = function () {
  return this.y1d_1.u1();
};
function JsonNull() {
  JsonNull_instance = this;
  JsonPrimitive.call(this);
  this.c1e_1 = 'null';
}
protoOf(JsonNull).u1d = function () {
  return false;
};
protoOf(JsonNull).v1d = function () {
  return this.c1e_1;
};
protoOf(JsonNull).d1e = function () {
  return JsonNullSerializer_getInstance();
};
protoOf(JsonNull).d13 = function (typeParamsSerializers) {
  return this.d1e();
};
var JsonNull_instance;
function JsonNull_getInstance() {
  if (JsonNull_instance == null)
    new JsonNull();
  return JsonNull_instance;
}
function JsonLiteral(body, isString, coerceToInlineType) {
  coerceToInlineType = coerceToInlineType === VOID ? null : coerceToInlineType;
  JsonPrimitive.call(this);
  this.e1e_1 = isString;
  this.f1e_1 = coerceToInlineType;
  this.g1e_1 = toString(body);
  if (!(this.f1e_1 == null)) {
    // Inline function 'kotlin.require' call
    // Inline function 'kotlin.require' call
    if (!this.f1e_1.zs()) {
      var message = 'Failed requirement.';
      throw IllegalArgumentException_init_$Create$(toString(message));
    }
  }
}
protoOf(JsonLiteral).u1d = function () {
  return this.e1e_1;
};
protoOf(JsonLiteral).v1d = function () {
  return this.g1e_1;
};
protoOf(JsonLiteral).toString = function () {
  var tmp;
  if (this.e1e_1) {
    // Inline function 'kotlin.text.buildString' call
    // Inline function 'kotlin.apply' call
    var this_0 = StringBuilder_init_$Create$();
    printQuoted(this_0, this.g1e_1);
    tmp = this_0.toString();
  } else {
    tmp = this.g1e_1;
  }
  return tmp;
};
protoOf(JsonLiteral).equals = function (other) {
  if (this === other)
    return true;
  if (other == null || !getKClassFromExpression(this).equals(getKClassFromExpression(other)))
    return false;
  if (!(other instanceof JsonLiteral))
    THROW_CCE();
  if (!(this.e1e_1 === other.e1e_1))
    return false;
  if (!(this.g1e_1 === other.g1e_1))
    return false;
  return true;
};
protoOf(JsonLiteral).hashCode = function () {
  var result = getBooleanHashCode(this.e1e_1);
  result = imul(31, result) + getStringHashCode(this.g1e_1) | 0;
  return result;
};
function get_booleanOrNull(_this__u8e3s4) {
  _init_properties_JsonElement_kt__7cbdc2();
  return toBooleanStrictOrNull_0(_this__u8e3s4.v1d());
}
function parseLongImpl(_this__u8e3s4) {
  _init_properties_JsonElement_kt__7cbdc2();
  return (new StringJsonLexer(_this__u8e3s4.v1d())).h1e();
}
function get_float(_this__u8e3s4) {
  _init_properties_JsonElement_kt__7cbdc2();
  // Inline function 'kotlin.text.toFloat' call
  var this_0 = _this__u8e3s4.v1d();
  // Inline function 'kotlin.js.unsafeCast' call
  // Inline function 'kotlin.js.asDynamic' call
  return toDouble(this_0);
}
function get_double(_this__u8e3s4) {
  _init_properties_JsonElement_kt__7cbdc2();
  return toDouble(_this__u8e3s4.v1d());
}
function get_contentOrNull(_this__u8e3s4) {
  _init_properties_JsonElement_kt__7cbdc2();
  var tmp;
  if (_this__u8e3s4 instanceof JsonNull) {
    tmp = null;
  } else {
    tmp = _this__u8e3s4.v1d();
  }
  return tmp;
}
function JsonPrimitive_0(value) {
  _init_properties_JsonElement_kt__7cbdc2();
  if (value == null)
    return JsonNull_getInstance();
  return new JsonLiteral(value, true);
}
function JsonPrimitive_1(value) {
  _init_properties_JsonElement_kt__7cbdc2();
  if (value == null)
    return JsonNull_getInstance();
  return new JsonLiteral(value, false);
}
function JsonPrimitive_2(value) {
  _init_properties_JsonElement_kt__7cbdc2();
  if (value == null)
    return JsonNull_getInstance();
  return new JsonLiteral(value, false);
}
function get_jsonPrimitive(_this__u8e3s4) {
  _init_properties_JsonElement_kt__7cbdc2();
  var tmp0_elvis_lhs = _this__u8e3s4 instanceof JsonPrimitive ? _this__u8e3s4 : null;
  var tmp;
  if (tmp0_elvis_lhs == null) {
    error(_this__u8e3s4, 'JsonPrimitive');
  } else {
    tmp = tmp0_elvis_lhs;
  }
  return tmp;
}
function error(_this__u8e3s4, element) {
  _init_properties_JsonElement_kt__7cbdc2();
  throw IllegalArgumentException_init_$Create$('Element ' + toString(getKClassFromExpression(_this__u8e3s4)) + ' is not a ' + element);
}
function JsonUnquotedLiteral(value) {
  _init_properties_JsonElement_kt__7cbdc2();
  var tmp;
  if (value == null) {
    tmp = JsonNull_getInstance();
  } else if (value === JsonNull_getInstance().c1e_1) {
    throw new JsonEncodingException("Creating a literal unquoted value of 'null' is forbidden. If you want to create JSON null literal, use JsonNull object, otherwise, use JsonPrimitive");
  } else {
    tmp = new JsonLiteral(value, false, get_jsonUnquotedLiteralDescriptor());
  }
  return tmp;
}
var properties_initialized_JsonElement_kt_abxy8s;
function _init_properties_JsonElement_kt__7cbdc2() {
  if (!properties_initialized_JsonElement_kt_abxy8s) {
    properties_initialized_JsonElement_kt_abxy8s = true;
    jsonUnquotedLiteralDescriptor = InlinePrimitiveDescriptor('kotlinx.serialization.json.JsonUnquotedLiteral', serializer(StringCompanionObject_instance));
  }
}
function JsonElementSerializer$descriptor$lambda($this$buildSerialDescriptor) {
  $this$buildSerialDescriptor.wr('JsonPrimitive', defer(JsonElementSerializer$descriptor$lambda$lambda));
  $this$buildSerialDescriptor.wr('JsonNull', defer(JsonElementSerializer$descriptor$lambda$lambda_0));
  $this$buildSerialDescriptor.wr('JsonLiteral', defer(JsonElementSerializer$descriptor$lambda$lambda_1));
  $this$buildSerialDescriptor.wr('JsonObject', defer(JsonElementSerializer$descriptor$lambda$lambda_2));
  $this$buildSerialDescriptor.wr('JsonArray', defer(JsonElementSerializer$descriptor$lambda$lambda_3));
  return Unit_instance;
}
function JsonElementSerializer$descriptor$lambda$lambda() {
  return JsonPrimitiveSerializer_getInstance().i1e_1;
}
function JsonElementSerializer$descriptor$lambda$lambda_0() {
  return JsonNullSerializer_getInstance().j1e_1;
}
function JsonElementSerializer$descriptor$lambda$lambda_1() {
  return JsonLiteralSerializer_getInstance().k1e_1;
}
function JsonElementSerializer$descriptor$lambda$lambda_2() {
  return JsonObjectSerializer_getInstance().l1e_1;
}
function JsonElementSerializer$descriptor$lambda$lambda_3() {
  return JsonArraySerializer_getInstance().m1e_1;
}
function JsonElementSerializer() {
  JsonElementSerializer_instance = this;
  var tmp = this;
  var tmp_0 = SEALED_getInstance();
  tmp.n1e_1 = buildSerialDescriptor('kotlinx.serialization.json.JsonElement', tmp_0, [], JsonElementSerializer$descriptor$lambda);
}
protoOf(JsonElementSerializer).ir = function () {
  return this.n1e_1;
};
protoOf(JsonElementSerializer).o1e = function (encoder, value) {
  verify(encoder);
  if (value instanceof JsonPrimitive) {
    encoder.iw(JsonPrimitiveSerializer_getInstance(), value);
  } else {
    if (value instanceof JsonObject) {
      encoder.iw(JsonObjectSerializer_getInstance(), value);
    } else {
      if (value instanceof JsonArray) {
        encoder.iw(JsonArraySerializer_getInstance(), value);
      } else {
        noWhenBranchMatchedException();
      }
    }
  }
};
protoOf(JsonElementSerializer).jr = function (encoder, value) {
  return this.o1e(encoder, value instanceof JsonElement ? value : THROW_CCE());
};
protoOf(JsonElementSerializer).kr = function (decoder) {
  var input = asJsonDecoder(decoder);
  return input.t1d();
};
var JsonElementSerializer_instance;
function JsonElementSerializer_getInstance() {
  if (JsonElementSerializer_instance == null)
    new JsonElementSerializer();
  return JsonElementSerializer_instance;
}
function defer(deferred) {
  return new defer$1(deferred);
}
function JsonPrimitiveSerializer() {
  JsonPrimitiveSerializer_instance = this;
  this.i1e_1 = buildSerialDescriptor('kotlinx.serialization.json.JsonPrimitive', STRING_getInstance(), []);
}
protoOf(JsonPrimitiveSerializer).ir = function () {
  return this.i1e_1;
};
protoOf(JsonPrimitiveSerializer).p1e = function (encoder, value) {
  verify(encoder);
  var tmp;
  if (value instanceof JsonNull) {
    encoder.iw(JsonNullSerializer_getInstance(), JsonNull_getInstance());
    tmp = Unit_instance;
  } else {
    var tmp_0 = JsonLiteralSerializer_getInstance();
    encoder.iw(tmp_0, value instanceof JsonLiteral ? value : THROW_CCE());
    tmp = Unit_instance;
  }
  return tmp;
};
protoOf(JsonPrimitiveSerializer).jr = function (encoder, value) {
  return this.p1e(encoder, value instanceof JsonPrimitive ? value : THROW_CCE());
};
protoOf(JsonPrimitiveSerializer).kr = function (decoder) {
  var result = asJsonDecoder(decoder).t1d();
  if (!(result instanceof JsonPrimitive))
    throw JsonDecodingException_0(-1, 'Unexpected JSON element, expected JsonPrimitive, had ' + toString(getKClassFromExpression(result)), toString(result));
  return result;
};
var JsonPrimitiveSerializer_instance;
function JsonPrimitiveSerializer_getInstance() {
  if (JsonPrimitiveSerializer_instance == null)
    new JsonPrimitiveSerializer();
  return JsonPrimitiveSerializer_instance;
}
function JsonNullSerializer() {
  JsonNullSerializer_instance = this;
  this.j1e_1 = buildSerialDescriptor('kotlinx.serialization.json.JsonNull', ENUM_getInstance(), []);
}
protoOf(JsonNullSerializer).ir = function () {
  return this.j1e_1;
};
protoOf(JsonNullSerializer).q1e = function (encoder, value) {
  verify(encoder);
  encoder.lv();
};
protoOf(JsonNullSerializer).jr = function (encoder, value) {
  return this.q1e(encoder, value instanceof JsonNull ? value : THROW_CCE());
};
protoOf(JsonNullSerializer).kr = function (decoder) {
  verify_0(decoder);
  if (decoder.cu()) {
    throw new JsonDecodingException("Expected 'null' literal");
  }
  decoder.du();
  return JsonNull_getInstance();
};
var JsonNullSerializer_instance;
function JsonNullSerializer_getInstance() {
  if (JsonNullSerializer_instance == null)
    new JsonNullSerializer();
  return JsonNullSerializer_instance;
}
function JsonLiteralSerializer() {
  JsonLiteralSerializer_instance = this;
  this.k1e_1 = PrimitiveSerialDescriptor('kotlinx.serialization.json.JsonLiteral', STRING_getInstance());
}
protoOf(JsonLiteralSerializer).ir = function () {
  return this.k1e_1;
};
protoOf(JsonLiteralSerializer).r1e = function (encoder, value) {
  verify(encoder);
  if (value.e1e_1) {
    return encoder.uv(value.g1e_1);
  }
  if (!(value.f1e_1 == null)) {
    return encoder.wv(value.f1e_1).uv(value.g1e_1);
  }
  var tmp0_safe_receiver = toLongOrNull(value.g1e_1);
  if (tmp0_safe_receiver == null)
    null;
  else {
    // Inline function 'kotlin.let' call
    return encoder.qv(tmp0_safe_receiver);
  }
  var tmp1_safe_receiver = toULongOrNull(value.g1e_1);
  var tmp = tmp1_safe_receiver;
  if ((tmp == null ? null : new ULong(tmp)) == null)
    null;
  else {
    var tmp_0 = tmp1_safe_receiver;
    // Inline function 'kotlin.let' call
    var it = (tmp_0 == null ? null : new ULong(tmp_0)).n2_1;
    var tmp_1 = encoder.wv(serializer_0(Companion_getInstance()).ir());
    // Inline function 'kotlin.ULong.toLong' call
    var tmp$ret$1 = _ULong___get_data__impl__fggpzb(it);
    tmp_1.qv(tmp$ret$1);
    return Unit_instance;
  }
  var tmp2_safe_receiver = toDoubleOrNull(value.g1e_1);
  if (tmp2_safe_receiver == null)
    null;
  else {
    // Inline function 'kotlin.let' call
    return encoder.sv(tmp2_safe_receiver);
  }
  var tmp3_safe_receiver = toBooleanStrictOrNull(value.g1e_1);
  if (tmp3_safe_receiver == null)
    null;
  else {
    // Inline function 'kotlin.let' call
    return encoder.mv(tmp3_safe_receiver);
  }
  encoder.uv(value.g1e_1);
};
protoOf(JsonLiteralSerializer).jr = function (encoder, value) {
  return this.r1e(encoder, value instanceof JsonLiteral ? value : THROW_CCE());
};
protoOf(JsonLiteralSerializer).kr = function (decoder) {
  var result = asJsonDecoder(decoder).t1d();
  if (!(result instanceof JsonLiteral))
    throw JsonDecodingException_0(-1, 'Unexpected JSON element, expected JsonLiteral, had ' + toString(getKClassFromExpression(result)), toString(result));
  return result;
};
var JsonLiteralSerializer_instance;
function JsonLiteralSerializer_getInstance() {
  if (JsonLiteralSerializer_instance == null)
    new JsonLiteralSerializer();
  return JsonLiteralSerializer_instance;
}
function JsonObjectDescriptor() {
  JsonObjectDescriptor_instance = this;
  this.s1e_1 = MapSerializer(serializer(StringCompanionObject_instance), JsonElementSerializer_getInstance()).ir();
  this.t1e_1 = 'kotlinx.serialization.json.JsonObject';
}
protoOf(JsonObjectDescriptor).js = function () {
  return this.t1e_1;
};
protoOf(JsonObjectDescriptor).ct = function (index) {
  return this.s1e_1.ct(index);
};
protoOf(JsonObjectDescriptor).dt = function (name) {
  return this.s1e_1.dt(name);
};
protoOf(JsonObjectDescriptor).et = function (index) {
  return this.s1e_1.et(index);
};
protoOf(JsonObjectDescriptor).ft = function (index) {
  return this.s1e_1.ft(index);
};
protoOf(JsonObjectDescriptor).gt = function (index) {
  return this.s1e_1.gt(index);
};
protoOf(JsonObjectDescriptor).ys = function () {
  return this.s1e_1.ys();
};
protoOf(JsonObjectDescriptor).rs = function () {
  return this.s1e_1.rs();
};
protoOf(JsonObjectDescriptor).zs = function () {
  return this.s1e_1.zs();
};
protoOf(JsonObjectDescriptor).at = function () {
  return this.s1e_1.at();
};
protoOf(JsonObjectDescriptor).bt = function () {
  return this.s1e_1.bt();
};
var JsonObjectDescriptor_instance;
function JsonObjectDescriptor_getInstance() {
  if (JsonObjectDescriptor_instance == null)
    new JsonObjectDescriptor();
  return JsonObjectDescriptor_instance;
}
function JsonObjectSerializer() {
  JsonObjectSerializer_instance = this;
  this.l1e_1 = JsonObjectDescriptor_getInstance();
}
protoOf(JsonObjectSerializer).ir = function () {
  return this.l1e_1;
};
protoOf(JsonObjectSerializer).u1e = function (encoder, value) {
  verify(encoder);
  MapSerializer(serializer(StringCompanionObject_instance), JsonElementSerializer_getInstance()).jr(encoder, value);
};
protoOf(JsonObjectSerializer).jr = function (encoder, value) {
  return this.u1e(encoder, value instanceof JsonObject ? value : THROW_CCE());
};
protoOf(JsonObjectSerializer).kr = function (decoder) {
  verify_0(decoder);
  return new JsonObject(MapSerializer(serializer(StringCompanionObject_instance), JsonElementSerializer_getInstance()).kr(decoder));
};
var JsonObjectSerializer_instance;
function JsonObjectSerializer_getInstance() {
  if (JsonObjectSerializer_instance == null)
    new JsonObjectSerializer();
  return JsonObjectSerializer_instance;
}
function JsonArrayDescriptor() {
  JsonArrayDescriptor_instance = this;
  this.v1e_1 = ListSerializer(JsonElementSerializer_getInstance()).ir();
  this.w1e_1 = 'kotlinx.serialization.json.JsonArray';
}
protoOf(JsonArrayDescriptor).js = function () {
  return this.w1e_1;
};
protoOf(JsonArrayDescriptor).ct = function (index) {
  return this.v1e_1.ct(index);
};
protoOf(JsonArrayDescriptor).dt = function (name) {
  return this.v1e_1.dt(name);
};
protoOf(JsonArrayDescriptor).et = function (index) {
  return this.v1e_1.et(index);
};
protoOf(JsonArrayDescriptor).ft = function (index) {
  return this.v1e_1.ft(index);
};
protoOf(JsonArrayDescriptor).gt = function (index) {
  return this.v1e_1.gt(index);
};
protoOf(JsonArrayDescriptor).ys = function () {
  return this.v1e_1.ys();
};
protoOf(JsonArrayDescriptor).rs = function () {
  return this.v1e_1.rs();
};
protoOf(JsonArrayDescriptor).zs = function () {
  return this.v1e_1.zs();
};
protoOf(JsonArrayDescriptor).at = function () {
  return this.v1e_1.at();
};
protoOf(JsonArrayDescriptor).bt = function () {
  return this.v1e_1.bt();
};
var JsonArrayDescriptor_instance;
function JsonArrayDescriptor_getInstance() {
  if (JsonArrayDescriptor_instance == null)
    new JsonArrayDescriptor();
  return JsonArrayDescriptor_instance;
}
function JsonArraySerializer() {
  JsonArraySerializer_instance = this;
  this.m1e_1 = JsonArrayDescriptor_getInstance();
}
protoOf(JsonArraySerializer).ir = function () {
  return this.m1e_1;
};
protoOf(JsonArraySerializer).x1e = function (encoder, value) {
  verify(encoder);
  ListSerializer(JsonElementSerializer_getInstance()).jr(encoder, value);
};
protoOf(JsonArraySerializer).jr = function (encoder, value) {
  return this.x1e(encoder, value instanceof JsonArray ? value : THROW_CCE());
};
protoOf(JsonArraySerializer).kr = function (decoder) {
  verify_0(decoder);
  return new JsonArray(ListSerializer(JsonElementSerializer_getInstance()).kr(decoder));
};
var JsonArraySerializer_instance;
function JsonArraySerializer_getInstance() {
  if (JsonArraySerializer_instance == null)
    new JsonArraySerializer();
  return JsonArraySerializer_instance;
}
function verify(encoder) {
  asJsonEncoder(encoder);
}
function asJsonDecoder(_this__u8e3s4) {
  var tmp0_elvis_lhs = isInterface(_this__u8e3s4, JsonDecoder) ? _this__u8e3s4 : null;
  var tmp;
  if (tmp0_elvis_lhs == null) {
    throw IllegalStateException_init_$Create$('This serializer can be used only with Json format.' + ('Expected Decoder to be JsonDecoder, got ' + toString(getKClassFromExpression(_this__u8e3s4))));
  } else {
    tmp = tmp0_elvis_lhs;
  }
  return tmp;
}
function verify_0(decoder) {
  asJsonDecoder(decoder);
}
function asJsonEncoder(_this__u8e3s4) {
  var tmp0_elvis_lhs = isInterface(_this__u8e3s4, JsonEncoder) ? _this__u8e3s4 : null;
  var tmp;
  if (tmp0_elvis_lhs == null) {
    throw IllegalStateException_init_$Create$('This serializer can be used only with Json format.' + ('Expected Encoder to be JsonEncoder, got ' + toString(getKClassFromExpression(_this__u8e3s4))));
  } else {
    tmp = tmp0_elvis_lhs;
  }
  return tmp;
}
function _get_original__l7ku1m($this) {
  var tmp0 = $this.y1e_1;
  var tmp = KProperty1;
  // Inline function 'kotlin.getValue' call
  getPropertyCallableRef('original', 1, tmp, defer$o$_get_original_$ref_3cje7k(), null);
  return tmp0.d2();
}
function defer$o$_get_original_$ref_3cje7k() {
  return function (p0) {
    return _get_original__l7ku1m(p0);
  };
}
function defer$1($deferred) {
  this.y1e_1 = lazy($deferred);
}
protoOf(defer$1).js = function () {
  return _get_original__l7ku1m(this).js();
};
protoOf(defer$1).ys = function () {
  return _get_original__l7ku1m(this).ys();
};
protoOf(defer$1).at = function () {
  return _get_original__l7ku1m(this).at();
};
protoOf(defer$1).ct = function (index) {
  return _get_original__l7ku1m(this).ct(index);
};
protoOf(defer$1).dt = function (name) {
  return _get_original__l7ku1m(this).dt(name);
};
protoOf(defer$1).et = function (index) {
  return _get_original__l7ku1m(this).et(index);
};
protoOf(defer$1).ft = function (index) {
  return _get_original__l7ku1m(this).ft(index);
};
protoOf(defer$1).gt = function (index) {
  return _get_original__l7ku1m(this).gt(index);
};
function JsonEncoder() {
}
function Composer(writer) {
  this.z1e_1 = writer;
  this.a1f_1 = true;
}
protoOf(Composer).b1f = function () {
  this.a1f_1 = true;
};
protoOf(Composer).c1f = function () {
  return Unit_instance;
};
protoOf(Composer).d1f = function () {
  this.a1f_1 = false;
};
protoOf(Composer).e1f = function () {
  this.a1f_1 = false;
};
protoOf(Composer).f1f = function () {
  return Unit_instance;
};
protoOf(Composer).g1f = function (v) {
  return this.z1e_1.h1f(v);
};
protoOf(Composer).i1f = function (v) {
  return this.z1e_1.j1f(v);
};
protoOf(Composer).k1f = function (v) {
  return this.z1e_1.j1f(v.toString());
};
protoOf(Composer).l1f = function (v) {
  return this.z1e_1.j1f(v.toString());
};
protoOf(Composer).m1f = function (v) {
  return this.z1e_1.n1f(fromInt(v));
};
protoOf(Composer).o1f = function (v) {
  return this.z1e_1.n1f(fromInt(v));
};
protoOf(Composer).p1f = function (v) {
  return this.z1e_1.n1f(fromInt(v));
};
protoOf(Composer).q1f = function (v) {
  return this.z1e_1.n1f(v);
};
protoOf(Composer).r1f = function (v) {
  return this.z1e_1.j1f(v.toString());
};
protoOf(Composer).s1f = function (value) {
  return this.z1e_1.t1f(value);
};
function Composer_0(sb, json) {
  return json.o1b_1.f1d_1 ? new ComposerWithPrettyPrint(sb, json) : new Composer(sb);
}
function ComposerForUnsignedNumbers(writer, forceQuoting) {
  Composer.call(this, writer);
  this.w1f_1 = forceQuoting;
}
protoOf(ComposerForUnsignedNumbers).p1f = function (v) {
  if (this.w1f_1) {
    // Inline function 'kotlin.toUInt' call
    var tmp$ret$0 = _UInt___init__impl__l7qpdl(v);
    this.s1f(UInt__toString_impl_dbgl21(tmp$ret$0));
  } else {
    // Inline function 'kotlin.toUInt' call
    var tmp$ret$1 = _UInt___init__impl__l7qpdl(v);
    this.i1f(UInt__toString_impl_dbgl21(tmp$ret$1));
  }
};
protoOf(ComposerForUnsignedNumbers).q1f = function (v) {
  if (this.w1f_1) {
    // Inline function 'kotlin.toULong' call
    var tmp$ret$0 = _ULong___init__impl__c78o9k(v);
    this.s1f(ULong__toString_impl_f9au7k(tmp$ret$0));
  } else {
    // Inline function 'kotlin.toULong' call
    var tmp$ret$1 = _ULong___init__impl__c78o9k(v);
    this.i1f(ULong__toString_impl_f9au7k(tmp$ret$1));
  }
};
protoOf(ComposerForUnsignedNumbers).m1f = function (v) {
  if (this.w1f_1) {
    // Inline function 'kotlin.toUByte' call
    var tmp$ret$0 = _UByte___init__impl__g9hnc4(v);
    this.s1f(UByte__toString_impl_v72jg(tmp$ret$0));
  } else {
    // Inline function 'kotlin.toUByte' call
    var tmp$ret$1 = _UByte___init__impl__g9hnc4(v);
    this.i1f(UByte__toString_impl_v72jg(tmp$ret$1));
  }
};
protoOf(ComposerForUnsignedNumbers).o1f = function (v) {
  if (this.w1f_1) {
    // Inline function 'kotlin.toUShort' call
    var tmp$ret$0 = _UShort___init__impl__jigrne(v);
    this.s1f(UShort__toString_impl_edaoee(tmp$ret$0));
  } else {
    // Inline function 'kotlin.toUShort' call
    var tmp$ret$1 = _UShort___init__impl__jigrne(v);
    this.i1f(UShort__toString_impl_edaoee(tmp$ret$1));
  }
};
function ComposerForUnquotedLiterals(writer, forceQuoting) {
  Composer.call(this, writer);
  this.z1f_1 = forceQuoting;
}
protoOf(ComposerForUnquotedLiterals).s1f = function (value) {
  if (this.z1f_1) {
    protoOf(Composer).s1f.call(this, value);
  } else {
    protoOf(Composer).i1f.call(this, value);
  }
};
function ComposerWithPrettyPrint(writer, json) {
  Composer.call(this, writer);
  this.c1g_1 = json;
  this.d1g_1 = 0;
}
protoOf(ComposerWithPrettyPrint).b1f = function () {
  this.a1f_1 = true;
  this.d1g_1 = this.d1g_1 + 1 | 0;
};
protoOf(ComposerWithPrettyPrint).c1f = function () {
  this.d1g_1 = this.d1g_1 - 1 | 0;
};
protoOf(ComposerWithPrettyPrint).d1f = function () {
  this.a1f_1 = false;
  this.i1f('\n');
  // Inline function 'kotlin.repeat' call
  var times = this.d1g_1;
  var inductionVariable = 0;
  if (inductionVariable < times)
    do {
      var index = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      this.i1f(this.c1g_1.o1b_1.h1d_1);
    }
     while (inductionVariable < times);
};
protoOf(ComposerWithPrettyPrint).e1f = function () {
  if (this.a1f_1)
    this.a1f_1 = false;
  else {
    this.d1f();
  }
};
protoOf(ComposerWithPrettyPrint).f1f = function () {
  this.g1f(_Char___init__impl__6a9atx(32));
};
function readIfAbsent($this, descriptor, index) {
  $this.f1g_1 = (!descriptor.gt(index) && descriptor.ft(index).rs());
  return $this.f1g_1;
}
function JsonElementMarker$readIfAbsent$ref(p0) {
  var l = function (_this__u8e3s4, p0_0) {
    var tmp0 = p0;
    return readIfAbsent(tmp0, _this__u8e3s4, p0_0);
  };
  l.callableName = 'readIfAbsent';
  return l;
}
function JsonElementMarker(descriptor) {
  var tmp = this;
  tmp.e1g_1 = new ElementMarker(descriptor, JsonElementMarker$readIfAbsent$ref(this));
  this.f1g_1 = false;
}
protoOf(JsonElementMarker).g1g = function (index) {
  this.e1g_1.v10(index);
};
protoOf(JsonElementMarker).h1g = function () {
  return this.e1g_1.w10();
};
function JsonDecodingException(message) {
  JsonException.call(this, message);
  captureStack(this, JsonDecodingException);
}
function JsonDecodingException_0(offset, message, input) {
  return JsonDecodingException_1(offset, message + '\nJSON input: ' + toString(minify(input, offset)));
}
function JsonException(message) {
  SerializationException_init_$Init$(message, this);
  captureStack(this, JsonException);
}
function JsonDecodingException_1(offset, message) {
  return new JsonDecodingException(offset >= 0 ? 'Unexpected JSON token at offset ' + offset + ': ' + message : message);
}
function minify(_this__u8e3s4, offset) {
  offset = offset === VOID ? -1 : offset;
  if (charSequenceLength(_this__u8e3s4) < 200)
    return _this__u8e3s4;
  if (offset === -1) {
    var start = charSequenceLength(_this__u8e3s4) - 60 | 0;
    if (start <= 0)
      return _this__u8e3s4;
    // Inline function 'kotlin.text.substring' call
    var endIndex = charSequenceLength(_this__u8e3s4);
    return '.....' + toString(charSequenceSubSequence(_this__u8e3s4, start, endIndex));
  }
  var start_0 = offset - 30 | 0;
  var end = offset + 30 | 0;
  var prefix = start_0 <= 0 ? '' : '.....';
  var suffix = end >= charSequenceLength(_this__u8e3s4) ? '' : '.....';
  var tmp2 = coerceAtLeast(start_0, 0);
  // Inline function 'kotlin.text.substring' call
  var endIndex_0 = coerceAtMost(end, charSequenceLength(_this__u8e3s4));
  return prefix + toString(charSequenceSubSequence(_this__u8e3s4, tmp2, endIndex_0)) + suffix;
}
function invalidTrailingComma(_this__u8e3s4, entity) {
  entity = entity === VOID ? 'object' : entity;
  _this__u8e3s4.i1g('Trailing comma before the end of JSON ' + entity, _this__u8e3s4.d1c_1 - 1 | 0, "Trailing commas are non-complaint JSON and not allowed by default. Use 'allowTrailingComma = true' in 'Json {}' builder to support them.");
}
function throwInvalidFloatingPointDecoded(_this__u8e3s4, result) {
  _this__u8e3s4.j1g('Unexpected special floating-point value ' + toString(result) + '. By default, ' + 'non-finite floating point values are prohibited because they do not conform JSON specification', VOID, "It is possible to deserialize them using 'JsonBuilder.allowSpecialFloatingPointValues = true'");
}
function JsonEncodingException(message) {
  JsonException.call(this, message);
  captureStack(this, JsonEncodingException);
}
function InvalidFloatingPointEncoded(value, output) {
  return new JsonEncodingException('Unexpected special floating-point value ' + toString(value) + '. By default, ' + "non-finite floating point values are prohibited because they do not conform JSON specification. It is possible to deserialize them using 'JsonBuilder.allowSpecialFloatingPointValues = true'\n" + ('Current output: ' + toString(minify(output))));
}
function InvalidFloatingPointDecoded(value, key, output) {
  return JsonDecodingException_1(-1, unexpectedFpErrorMessage(value, key, output));
}
function InvalidKeyKindException(keyDescriptor) {
  return new JsonEncodingException("Value of type '" + keyDescriptor.js() + "' can't be used in JSON as a key in the map. " + ("It should have either primitive or enum kind, but its kind is '" + keyDescriptor.ys().toString() + "'.\n") + "Use 'allowStructuredMapKeys = true' in 'Json {}' builder to convert such maps to [key1, value1, key2, value2,...] arrays.");
}
function unexpectedFpErrorMessage(value, key, output) {
  return 'Unexpected special floating-point value ' + toString(value) + ' with key ' + key + '. By default, ' + "non-finite floating point values are prohibited because they do not conform JSON specification. It is possible to deserialize them using 'JsonBuilder.allowSpecialFloatingPointValues = true'\n" + ('Current output: ' + toString(minify(output)));
}
function get_JsonDeserializationNamesKey() {
  _init_properties_JsonNamesMap_kt__cbbp0k();
  return JsonDeserializationNamesKey;
}
var JsonDeserializationNamesKey;
function get_JsonSerializationNamesKey() {
  _init_properties_JsonNamesMap_kt__cbbp0k();
  return JsonSerializationNamesKey;
}
var JsonSerializationNamesKey;
function ignoreUnknownKeys(_this__u8e3s4, json) {
  _init_properties_JsonNamesMap_kt__cbbp0k();
  var tmp;
  if (json.o1b_1.c1d_1) {
    tmp = true;
  } else {
    var tmp0 = _this__u8e3s4.bt();
    var tmp$ret$0;
    $l$block_0: {
      // Inline function 'kotlin.collections.any' call
      var tmp_0;
      if (isInterface(tmp0, Collection)) {
        tmp_0 = tmp0.t();
      } else {
        tmp_0 = false;
      }
      if (tmp_0) {
        tmp$ret$0 = false;
        break $l$block_0;
      }
      var _iterator__ex2g4s = tmp0.v();
      while (_iterator__ex2g4s.f()) {
        var element = _iterator__ex2g4s.e();
        if (element instanceof JsonIgnoreUnknownKeys) {
          tmp$ret$0 = true;
          break $l$block_0;
        }
      }
      tmp$ret$0 = false;
    }
    tmp = tmp$ret$0;
  }
  return tmp;
}
function getJsonNameIndex(_this__u8e3s4, json, name) {
  _init_properties_JsonNamesMap_kt__cbbp0k();
  if (decodeCaseInsensitive(json, _this__u8e3s4)) {
    // Inline function 'kotlin.text.lowercase' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp$ret$1 = name.toLowerCase();
    return getJsonNameIndexSlowPath(_this__u8e3s4, json, tmp$ret$1);
  }
  var strategy = namingStrategy(_this__u8e3s4, json);
  if (!(strategy == null))
    return getJsonNameIndexSlowPath(_this__u8e3s4, json, name);
  var index = _this__u8e3s4.dt(name);
  if (!(index === -3))
    return index;
  if (!json.o1b_1.m1d_1)
    return index;
  return getJsonNameIndexSlowPath(_this__u8e3s4, json, name);
}
function getJsonNameIndexOrThrow(_this__u8e3s4, json, name, suffix) {
  suffix = suffix === VOID ? '' : suffix;
  _init_properties_JsonNamesMap_kt__cbbp0k();
  var index = getJsonNameIndex(_this__u8e3s4, json, name);
  if (index === -3)
    throw SerializationException_init_$Create$(_this__u8e3s4.js() + " does not contain element with name '" + name + "'" + suffix);
  return index;
}
function getJsonElementName(_this__u8e3s4, json, index) {
  _init_properties_JsonNamesMap_kt__cbbp0k();
  var strategy = namingStrategy(_this__u8e3s4, json);
  return strategy == null ? _this__u8e3s4.ct(index) : serializationNamesIndices(_this__u8e3s4, json, strategy)[index];
}
function namingStrategy(_this__u8e3s4, json) {
  _init_properties_JsonNamesMap_kt__cbbp0k();
  return equals(_this__u8e3s4.ys(), CLASS_getInstance()) ? json.o1b_1.n1d_1 : null;
}
function deserializationNamesMap(_this__u8e3s4, descriptor) {
  _init_properties_JsonNamesMap_kt__cbbp0k();
  var tmp = get_schemaCache(_this__u8e3s4);
  var tmp_0 = get_JsonDeserializationNamesKey();
  return tmp.l1g(descriptor, tmp_0, deserializationNamesMap$lambda(descriptor, _this__u8e3s4));
}
function decodeCaseInsensitive(_this__u8e3s4, descriptor) {
  _init_properties_JsonNamesMap_kt__cbbp0k();
  return _this__u8e3s4.o1b_1.o1d_1 && equals(descriptor.ys(), ENUM_getInstance());
}
function getJsonNameIndexSlowPath(_this__u8e3s4, json, name) {
  _init_properties_JsonNamesMap_kt__cbbp0k();
  var tmp0_elvis_lhs = deserializationNamesMap(json, _this__u8e3s4).m3(name);
  return tmp0_elvis_lhs == null ? -3 : tmp0_elvis_lhs;
}
function serializationNamesIndices(_this__u8e3s4, json, strategy) {
  _init_properties_JsonNamesMap_kt__cbbp0k();
  var tmp = get_schemaCache(json);
  var tmp_0 = get_JsonSerializationNamesKey();
  return tmp.l1g(_this__u8e3s4, tmp_0, serializationNamesIndices$lambda(_this__u8e3s4, strategy));
}
function buildDeserializationNamesMap(_this__u8e3s4, json) {
  _init_properties_JsonNamesMap_kt__cbbp0k();
  // Inline function 'kotlin.collections.mutableMapOf' call
  var builder = LinkedHashMap_init_$Create$();
  var useLowercaseEnums = decodeCaseInsensitive(json, _this__u8e3s4);
  var strategyForClasses = namingStrategy(_this__u8e3s4, json);
  var inductionVariable = 0;
  var last = _this__u8e3s4.at();
  if (inductionVariable < last)
    do {
      var i = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      // Inline function 'kotlin.collections.filterIsInstance' call
      var tmp0 = _this__u8e3s4.et(i);
      // Inline function 'kotlin.collections.filterIsInstanceTo' call
      var destination = ArrayList_init_$Create$();
      var _iterator__ex2g4s = tmp0.v();
      while (_iterator__ex2g4s.f()) {
        var element = _iterator__ex2g4s.e();
        if (element instanceof JsonNames) {
          destination.e1(element);
        }
      }
      var tmp0_safe_receiver = singleOrNull(destination);
      var tmp1_safe_receiver = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.m1g_1;
      if (tmp1_safe_receiver == null)
        null;
      else {
        // Inline function 'kotlin.collections.forEach' call
        var inductionVariable_0 = 0;
        var last_0 = tmp1_safe_receiver.length;
        while (inductionVariable_0 < last_0) {
          var element_0 = tmp1_safe_receiver[inductionVariable_0];
          inductionVariable_0 = inductionVariable_0 + 1 | 0;
          var tmp;
          if (useLowercaseEnums) {
            // Inline function 'kotlin.text.lowercase' call
            // Inline function 'kotlin.js.asDynamic' call
            tmp = element_0.toLowerCase();
          } else {
            tmp = element_0;
          }
          buildDeserializationNamesMap$putOrThrow(builder, _this__u8e3s4, tmp, i);
        }
      }
      var tmp_0;
      if (useLowercaseEnums) {
        // Inline function 'kotlin.text.lowercase' call
        // Inline function 'kotlin.js.asDynamic' call
        tmp_0 = _this__u8e3s4.ct(i).toLowerCase();
      } else if (!(strategyForClasses == null)) {
        tmp_0 = strategyForClasses.n1g(_this__u8e3s4, i, _this__u8e3s4.ct(i));
      } else {
        tmp_0 = null;
      }
      var nameToPut = tmp_0;
      if (nameToPut == null)
        null;
      else {
        // Inline function 'kotlin.let' call
        buildDeserializationNamesMap$putOrThrow(builder, _this__u8e3s4, nameToPut, i);
      }
    }
     while (inductionVariable < last);
  // Inline function 'kotlin.collections.ifEmpty' call
  var tmp_1;
  if (builder.t()) {
    tmp_1 = emptyMap();
  } else {
    tmp_1 = builder;
  }
  return tmp_1;
}
function deserializationNamesMap$lambda($descriptor, $this_deserializationNamesMap) {
  return function () {
    return buildDeserializationNamesMap($descriptor, $this_deserializationNamesMap);
  };
}
function serializationNamesIndices$lambda($this_serializationNamesIndices, $strategy) {
  return function () {
    var tmp = 0;
    var tmp_0 = $this_serializationNamesIndices.at();
    // Inline function 'kotlin.arrayOfNulls' call
    var tmp_1 = Array(tmp_0);
    while (tmp < tmp_0) {
      var tmp_2 = tmp;
      var baseName = $this_serializationNamesIndices.ct(tmp_2);
      tmp_1[tmp_2] = $strategy.n1g($this_serializationNamesIndices, tmp_2, baseName);
      tmp = tmp + 1 | 0;
    }
    return tmp_1;
  };
}
function buildDeserializationNamesMap$putOrThrow(_this__u8e3s4, $this_buildDeserializationNamesMap, name, index) {
  var entity = equals($this_buildDeserializationNamesMap.ys(), ENUM_getInstance()) ? 'enum value' : 'property';
  // Inline function 'kotlin.collections.contains' call
  // Inline function 'kotlin.collections.containsKey' call
  if ((isInterface(_this__u8e3s4, KtMap) ? _this__u8e3s4 : THROW_CCE()).k3(name)) {
    throw new JsonException("The suggested name '" + name + "' for " + entity + ' ' + $this_buildDeserializationNamesMap.ct(index) + ' is already one of the names for ' + entity + ' ' + ($this_buildDeserializationNamesMap.ct(getValue(_this__u8e3s4, name)) + ' in ' + toString($this_buildDeserializationNamesMap)));
  }
  // Inline function 'kotlin.collections.set' call
  _this__u8e3s4.e3(name, index);
}
var properties_initialized_JsonNamesMap_kt_ljpf42;
function _init_properties_JsonNamesMap_kt__cbbp0k() {
  if (!properties_initialized_JsonNamesMap_kt_ljpf42) {
    properties_initialized_JsonNamesMap_kt_ljpf42 = true;
    JsonDeserializationNamesKey = new Key();
    JsonSerializationNamesKey = new Key();
  }
}
function Tombstone() {
}
var Tombstone_instance;
function Tombstone_getInstance() {
  return Tombstone_instance;
}
function resize($this) {
  var newSize = imul($this.q1g_1, 2);
  $this.o1g_1 = copyOf($this.o1g_1, newSize);
  var tmp = 0;
  var tmp_0 = new Int32Array(newSize);
  while (tmp < newSize) {
    tmp_0[tmp] = -1;
    tmp = tmp + 1 | 0;
  }
  var newIndices = tmp_0;
  // Inline function 'kotlin.collections.copyInto' call
  var this_0 = $this.p1g_1;
  var endIndex = this_0.length;
  // Inline function 'kotlin.js.unsafeCast' call
  // Inline function 'kotlin.js.asDynamic' call
  var tmp_1 = this_0;
  // Inline function 'kotlin.js.unsafeCast' call
  // Inline function 'kotlin.js.asDynamic' call
  arrayCopy(tmp_1, newIndices, 0, 0, endIndex);
  $this.p1g_1 = newIndices;
}
function JsonPath() {
  var tmp = this;
  // Inline function 'kotlin.arrayOfNulls' call
  tmp.o1g_1 = Array(8);
  var tmp_0 = this;
  var tmp_1 = 0;
  var tmp_2 = new Int32Array(8);
  while (tmp_1 < 8) {
    tmp_2[tmp_1] = -1;
    tmp_1 = tmp_1 + 1 | 0;
  }
  tmp_0.p1g_1 = tmp_2;
  this.q1g_1 = -1;
}
protoOf(JsonPath).r1g = function (sd) {
  this.q1g_1 = this.q1g_1 + 1 | 0;
  var depth = this.q1g_1;
  if (depth === this.o1g_1.length) {
    resize(this);
  }
  this.o1g_1[depth] = sd;
};
protoOf(JsonPath).s1g = function (index) {
  this.p1g_1[this.q1g_1] = index;
};
protoOf(JsonPath).t1g = function (key) {
  var tmp;
  if (!(this.p1g_1[this.q1g_1] === -2)) {
    this.q1g_1 = this.q1g_1 + 1 | 0;
    tmp = this.q1g_1 === this.o1g_1.length;
  } else {
    tmp = false;
  }
  if (tmp) {
    resize(this);
  }
  this.o1g_1[this.q1g_1] = key;
  this.p1g_1[this.q1g_1] = -2;
};
protoOf(JsonPath).u1g = function () {
  if (this.p1g_1[this.q1g_1] === -2) {
    this.o1g_1[this.q1g_1] = Tombstone_instance;
  }
};
protoOf(JsonPath).v1g = function () {
  var depth = this.q1g_1;
  if (this.p1g_1[depth] === -2) {
    this.p1g_1[depth] = -1;
    this.q1g_1 = this.q1g_1 - 1 | 0;
  }
  if (!(this.q1g_1 === -1)) {
    this.q1g_1 = this.q1g_1 - 1 | 0;
  }
};
protoOf(JsonPath).w1g = function () {
  // Inline function 'kotlin.text.buildString' call
  // Inline function 'kotlin.apply' call
  var this_0 = StringBuilder_init_$Create$();
  this_0.s('$');
  // Inline function 'kotlin.repeat' call
  var times = this.q1g_1 + 1 | 0;
  var inductionVariable = 0;
  if (inductionVariable < times)
    do {
      var index = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      var element = this.o1g_1[index];
      if (!(element == null) ? isInterface(element, SerialDescriptor) : false) {
        if (equals(element.ys(), LIST_getInstance())) {
          if (!(this.p1g_1[index] === -1)) {
            this_0.s('[');
            this_0.zd(this.p1g_1[index]);
            this_0.s(']');
          }
        } else {
          var idx = this.p1g_1[index];
          if (idx >= 0) {
            this_0.s('.');
            this_0.s(element.ct(idx));
          }
        }
      } else {
        if (!(element === Tombstone_instance)) {
          this_0.s('[');
          this_0.s("'");
          this_0.w(element);
          this_0.s("'");
          this_0.s(']');
        }
      }
    }
     while (inductionVariable < times);
  return this_0.toString();
};
protoOf(JsonPath).toString = function () {
  return this.w1g();
};
function checkKind($this, descriptor, actualClass) {
  var kind = descriptor.ys();
  var tmp;
  if (kind instanceof PolymorphicKind) {
    tmp = true;
  } else {
    tmp = equals(kind, CONTEXTUAL_getInstance());
  }
  if (tmp) {
    throw IllegalArgumentException_init_$Create$('Serializer for ' + actualClass.q() + " can't be registered as a subclass for polymorphic serialization " + ('because its kind ' + kind.toString() + ' is not concrete. To work with multiple hierarchies, register it as a base class.'));
  }
  if ($this.y1g_1)
    return Unit_instance;
  if (!$this.z1g_1)
    return Unit_instance;
  var tmp_0;
  var tmp_1;
  if (equals(kind, LIST_getInstance()) || equals(kind, MAP_getInstance())) {
    tmp_1 = true;
  } else {
    tmp_1 = kind instanceof PrimitiveKind;
  }
  if (tmp_1) {
    tmp_0 = true;
  } else {
    tmp_0 = kind instanceof ENUM;
  }
  if (tmp_0) {
    throw IllegalArgumentException_init_$Create$('Serializer for ' + actualClass.q() + ' of kind ' + kind.toString() + ' cannot be serialized polymorphically with class discriminator.');
  }
}
function checkDiscriminatorCollisions($this, descriptor, actualClass) {
  var inductionVariable = 0;
  var last = descriptor.at();
  if (inductionVariable < last)
    do {
      var i = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      var name = descriptor.ct(i);
      if (name === $this.x1g_1) {
        throw IllegalArgumentException_init_$Create$('Polymorphic serializer for ' + toString(actualClass) + " has property '" + name + "' that conflicts " + 'with JSON class discriminator. You can either change class discriminator in JsonConfiguration, rename property with @SerialName annotation or fall back to array polymorphism');
      }
    }
     while (inductionVariable < last);
}
function JsonSerializersModuleValidator(configuration) {
  this.x1g_1 = configuration.k1d_1;
  this.y1g_1 = configuration.j1d_1;
  this.z1g_1 = !configuration.r1d_1.equals(ClassDiscriminatorMode_NONE_getInstance());
}
protoOf(JsonSerializersModuleValidator).f1b = function (kClass, provider) {
};
protoOf(JsonSerializersModuleValidator).i1b = function (baseClass, actualClass, actualSerializer) {
  var descriptor = actualSerializer.ir();
  checkKind(this, descriptor, actualClass);
  if (!this.y1g_1 && this.z1g_1) {
    checkDiscriminatorCollisions(this, descriptor, actualClass);
  }
};
protoOf(JsonSerializersModuleValidator).j1b = function (baseClass, defaultSerializerProvider) {
};
protoOf(JsonSerializersModuleValidator).k1b = function (baseClass, defaultDeserializerProvider) {
};
function encodeByWriter(json, writer, serializer, value) {
  var tmp = WriteMode_OBJ_getInstance();
  // Inline function 'kotlin.arrayOfNulls' call
  var size = get_entries().u1();
  var tmp$ret$0 = Array(size);
  var encoder = StreamingJsonEncoder_init_$Create$(writer, json, tmp, tmp$ret$0);
  encoder.iw(serializer, value);
}
function readObject($this) {
  // Inline function 'kotlinx.serialization.json.internal.JsonTreeReader.readObjectImpl' call
  var lastToken = $this.j1h_1.n1h(6);
  if ($this.j1h_1.o1h() === 4) {
    $this.j1h_1.j1g('Unexpected leading comma');
  }
  // Inline function 'kotlin.collections.linkedMapOf' call
  var result = LinkedHashMap_init_$Create$();
  $l$loop: while ($this.j1h_1.p1h()) {
    var key = $this.k1h_1 ? $this.j1h_1.r1h() : $this.j1h_1.q1h();
    $this.j1h_1.n1h(5);
    var element = $this.s1h();
    // Inline function 'kotlin.collections.set' call
    result.e3(key, element);
    lastToken = $this.j1h_1.t1h();
    var tmp0_subject = lastToken;
    if (tmp0_subject !== 4)
      if (tmp0_subject === 7)
        break $l$loop;
      else {
        $this.j1h_1.j1g('Expected end of the object or comma');
      }
  }
  if (lastToken === 6) {
    $this.j1h_1.n1h(7);
  } else if (lastToken === 4) {
    if (!$this.l1h_1) {
      invalidTrailingComma($this.j1h_1);
    }
    $this.j1h_1.n1h(7);
  }
  return new JsonObject(result);
}
function readObject_0($this, _this__u8e3s4, $completion) {
  var tmp = new $readObjectCOROUTINE$($this, _this__u8e3s4, $completion);
  tmp.oa_1 = Unit_instance;
  tmp.pa_1 = null;
  return tmp.ua();
}
function readArray($this) {
  var lastToken = $this.j1h_1.t1h();
  if ($this.j1h_1.o1h() === 4) {
    $this.j1h_1.j1g('Unexpected leading comma');
  }
  // Inline function 'kotlin.collections.arrayListOf' call
  var result = ArrayList_init_$Create$();
  while ($this.j1h_1.p1h()) {
    var element = $this.s1h();
    result.e1(element);
    lastToken = $this.j1h_1.t1h();
    if (!(lastToken === 4)) {
      var tmp0 = $this.j1h_1;
      // Inline function 'kotlinx.serialization.json.internal.AbstractJsonLexer.require' call
      var condition = lastToken === 9;
      var position = tmp0.d1c_1;
      if (!condition) {
        var tmp$ret$1 = 'Expected end of the array or comma';
        tmp0.j1g(tmp$ret$1, position);
      }
    }
  }
  if (lastToken === 8) {
    $this.j1h_1.n1h(9);
  } else if (lastToken === 4) {
    if (!$this.l1h_1) {
      invalidTrailingComma($this.j1h_1, 'array');
    }
    $this.j1h_1.n1h(9);
  }
  return new JsonArray(result);
}
function readValue($this, isString) {
  var tmp;
  if ($this.k1h_1 || !isString) {
    tmp = $this.j1h_1.r1h();
  } else {
    tmp = $this.j1h_1.q1h();
  }
  var string = tmp;
  if (!isString && string === 'null')
    return JsonNull_getInstance();
  return new JsonLiteral(string, isString);
}
function readDeepRecursive($this) {
  return invoke(new DeepRecursiveFunction(JsonTreeReader$readDeepRecursive$slambda_0($this, null)), Unit_instance);
}
function JsonTreeReader$readDeepRecursive$slambda(this$0, resultContinuation) {
  this.q1i_1 = this$0;
  CoroutineImpl.call(this, resultContinuation);
}
protoOf(JsonTreeReader$readDeepRecursive$slambda).u1i = function ($this$DeepRecursiveFunction, it, $completion) {
  var tmp = this.v1i($this$DeepRecursiveFunction, it, $completion);
  tmp.oa_1 = Unit_instance;
  tmp.pa_1 = null;
  return tmp.ua();
};
protoOf(JsonTreeReader$readDeepRecursive$slambda).hb = function (p1, p2, $completion) {
  var tmp = p1 instanceof DeepRecursiveScope ? p1 : THROW_CCE();
  return this.u1i(tmp, p2 instanceof Unit ? p2 : THROW_CCE(), $completion);
};
protoOf(JsonTreeReader$readDeepRecursive$slambda).ua = function () {
  var suspendResult = this.oa_1;
  $sm: do
    try {
      var tmp = this.ma_1;
      switch (tmp) {
        case 0:
          this.na_1 = 3;
          var tmp0_subject = this.q1i_1.j1h_1.o1h();
          if (tmp0_subject === 1) {
            this.t1i_1 = readValue(this.q1i_1, true);
            this.ma_1 = 2;
            continue $sm;
          } else {
            if (tmp0_subject === 0) {
              this.t1i_1 = readValue(this.q1i_1, false);
              this.ma_1 = 2;
              continue $sm;
            } else {
              if (tmp0_subject === 6) {
                this.ma_1 = 1;
                suspendResult = readObject_0(this.q1i_1, this.r1i_1, this);
                if (suspendResult === get_COROUTINE_SUSPENDED()) {
                  return suspendResult;
                }
                continue $sm;
              } else {
                if (tmp0_subject === 8) {
                  this.t1i_1 = readArray(this.q1i_1);
                  this.ma_1 = 2;
                  continue $sm;
                } else {
                  var tmp_0 = this;
                  this.q1i_1.j1h_1.j1g("Can't begin reading element, unexpected token");
                }
              }
            }
          }

          break;
        case 1:
          this.t1i_1 = suspendResult;
          this.ma_1 = 2;
          continue $sm;
        case 2:
          return this.t1i_1;
        case 3:
          throw this.pa_1;
      }
    } catch ($p) {
      var e = $p;
      if (this.na_1 === 3) {
        throw e;
      } else {
        this.ma_1 = this.na_1;
        this.pa_1 = e;
      }
    }
   while (true);
};
protoOf(JsonTreeReader$readDeepRecursive$slambda).v1i = function ($this$DeepRecursiveFunction, it, completion) {
  var i = new JsonTreeReader$readDeepRecursive$slambda(this.q1i_1, completion);
  i.r1i_1 = $this$DeepRecursiveFunction;
  i.s1i_1 = it;
  return i;
};
function JsonTreeReader$readDeepRecursive$slambda_0(this$0, resultContinuation) {
  var i = new JsonTreeReader$readDeepRecursive$slambda(this$0, resultContinuation);
  var l = function ($this$DeepRecursiveFunction, it, $completion) {
    return i.u1i($this$DeepRecursiveFunction, it, $completion);
  };
  l.$arity = 2;
  return l;
}
function $readObjectCOROUTINE$(_this__u8e3s4, _this__u8e3s4_0, resultContinuation) {
  CoroutineImpl.call(this, resultContinuation);
  this.c1i_1 = _this__u8e3s4;
  this.d1i_1 = _this__u8e3s4_0;
}
protoOf($readObjectCOROUTINE$).ua = function () {
  var suspendResult = this.oa_1;
  $sm: do
    try {
      var tmp = this.ma_1;
      switch (tmp) {
        case 0:
          this.na_1 = 5;
          this.f1i_1 = this.c1i_1;
          this.g1i_1 = this.f1i_1.j1h_1.n1h(6);
          if (this.f1i_1.j1h_1.o1h() === 4) {
            this.f1i_1.j1h_1.j1g('Unexpected leading comma');
          }

          var tmp_0 = this;
          tmp_0.e1i_1 = LinkedHashMap_init_$Create$();
          this.ma_1 = 1;
          continue $sm;
        case 1:
          if (!this.f1i_1.j1h_1.p1h()) {
            this.ma_1 = 4;
            continue $sm;
          }

          this.h1i_1 = this.f1i_1.k1h_1 ? this.f1i_1.j1h_1.r1h() : this.f1i_1.j1h_1.q1h();
          this.f1i_1.j1h_1.n1h(5);
          this.ma_1 = 2;
          suspendResult = this.d1i_1.wo(Unit_instance, this);
          if (suspendResult === get_COROUTINE_SUSPENDED()) {
            return suspendResult;
          }

          continue $sm;
        case 2:
          var element = suspendResult;
          var tmp0 = this.e1i_1;
          var key = this.h1i_1;
          tmp0.e3(key, element);
          this.g1i_1 = this.f1i_1.j1h_1.t1h();
          var tmp0_subject = this.g1i_1;
          if (tmp0_subject === 4) {
            this.ma_1 = 3;
            continue $sm;
          } else {
            if (tmp0_subject === 7) {
              this.ma_1 = 4;
              continue $sm;
            } else {
              this.f1i_1.j1h_1.j1g('Expected end of the object or comma');
            }
          }

          break;
        case 3:
          this.ma_1 = 1;
          continue $sm;
        case 4:
          if (this.g1i_1 === 6) {
            this.f1i_1.j1h_1.n1h(7);
          } else if (this.g1i_1 === 4) {
            if (!this.f1i_1.l1h_1) {
              invalidTrailingComma(this.f1i_1.j1h_1);
            }
            this.f1i_1.j1h_1.n1h(7);
          }

          return new JsonObject(this.e1i_1);
        case 5:
          throw this.pa_1;
      }
    } catch ($p) {
      var e = $p;
      if (this.na_1 === 5) {
        throw e;
      } else {
        this.ma_1 = this.na_1;
        this.pa_1 = e;
      }
    }
   while (true);
};
function JsonTreeReader(configuration, lexer) {
  this.j1h_1 = lexer;
  this.k1h_1 = configuration.d1d_1;
  this.l1h_1 = configuration.p1d_1;
  this.m1h_1 = 0;
}
protoOf(JsonTreeReader).s1h = function () {
  var token = this.j1h_1.o1h();
  var tmp;
  if (token === 1) {
    tmp = readValue(this, true);
  } else if (token === 0) {
    tmp = readValue(this, false);
  } else if (token === 6) {
    var tmp_0;
    this.m1h_1 = this.m1h_1 + 1 | 0;
    if (this.m1h_1 === 200) {
      tmp_0 = readDeepRecursive(this);
    } else {
      tmp_0 = readObject(this);
    }
    var result = tmp_0;
    this.m1h_1 = this.m1h_1 - 1 | 0;
    tmp = result;
  } else if (token === 8) {
    tmp = readArray(this);
  } else {
    this.j1h_1.j1g('Cannot read Json element because of unexpected ' + tokenDescription(token));
  }
  return tmp;
};
function classDiscriminator(_this__u8e3s4, json) {
  var _iterator__ex2g4s = _this__u8e3s4.bt().v();
  while (_iterator__ex2g4s.f()) {
    var annotation = _iterator__ex2g4s.e();
    if (annotation instanceof JsonClassDiscriminator)
      return annotation.w1i_1;
  }
  return json.o1b_1.k1d_1;
}
function validateIfSealed(serializer, actualSerializer, classDiscriminator) {
  if (!(serializer instanceof SealedClassSerializer))
    return Unit_instance;
  if (jsonCachedSerialNames(actualSerializer.ir()).a3(classDiscriminator)) {
    var baseName = serializer.ir().js();
    var actualName = actualSerializer.ir().js();
    // Inline function 'kotlin.error' call
    var message = "Sealed class '" + actualName + "' cannot be serialized as base class '" + baseName + "' because" + (" it has property name that conflicts with JSON class discriminator '" + classDiscriminator + "'. ") + 'You can either change class discriminator in JsonConfiguration, rename property with @SerialName annotation or fall back to array polymorphism';
    throw IllegalStateException_init_$Create$(toString(message));
  }
}
function checkKind_0(kind) {
  if (kind instanceof ENUM) {
    // Inline function 'kotlin.error' call
    var message = "Enums cannot be serialized polymorphically with 'type' parameter. You can use 'JsonBuilder.useArrayPolymorphism' instead";
    throw IllegalStateException_init_$Create$(toString(message));
  }
  if (kind instanceof PrimitiveKind) {
    // Inline function 'kotlin.error' call
    var message_0 = "Primitives cannot be serialized polymorphically with 'type' parameter. You can use 'JsonBuilder.useArrayPolymorphism' instead";
    throw IllegalStateException_init_$Create$(toString(message_0));
  }
  if (kind instanceof PolymorphicKind) {
    // Inline function 'kotlin.error' call
    var message_1 = 'Actual serializer for polymorphic cannot be polymorphic itself';
    throw IllegalStateException_init_$Create$(toString(message_1));
  }
}
function access$validateIfSealed$tPolymorphicKt(serializer, actualSerializer, classDiscriminator) {
  return validateIfSealed(serializer, actualSerializer, classDiscriminator);
}
function Key() {
}
function DescriptorSchemaCache() {
  this.k1g_1 = createMapForCache(16);
}
protoOf(DescriptorSchemaCache).x1i = function (descriptor, key, value) {
  // Inline function 'kotlin.collections.getOrPut' call
  var this_0 = this.k1g_1;
  var value_0 = this_0.m3(descriptor);
  var tmp;
  if (value_0 == null) {
    var answer = createMapForCache(2);
    this_0.e3(descriptor, answer);
    tmp = answer;
  } else {
    tmp = value_0;
  }
  var tmp0 = tmp;
  var tmp2 = key instanceof Key ? key : THROW_CCE();
  // Inline function 'kotlin.collections.set' call
  var value_1 = !(value == null) ? value : THROW_CCE();
  tmp0.e3(tmp2, value_1);
};
protoOf(DescriptorSchemaCache).l1g = function (descriptor, key, defaultValue) {
  var tmp0_safe_receiver = this.y1i(descriptor, key);
  if (tmp0_safe_receiver == null)
    null;
  else {
    // Inline function 'kotlin.let' call
    return tmp0_safe_receiver;
  }
  var value = defaultValue();
  this.x1i(descriptor, key, value);
  return value;
};
protoOf(DescriptorSchemaCache).y1i = function (descriptor, key) {
  var tmp0_safe_receiver = this.k1g_1.m3(descriptor);
  var tmp;
  if (tmp0_safe_receiver == null) {
    tmp = null;
  } else {
    tmp = tmp0_safe_receiver.m3(key instanceof Key ? key : THROW_CCE());
  }
  var tmp_0 = tmp;
  return !(tmp_0 == null) ? tmp_0 : null;
};
function DiscriminatorHolder(discriminatorToSkip) {
  this.z1i_1 = discriminatorToSkip;
}
function trySkip($this, _this__u8e3s4, unknownKey) {
  if (_this__u8e3s4 == null)
    return false;
  if (_this__u8e3s4.z1i_1 === unknownKey) {
    _this__u8e3s4.z1i_1 = null;
    return true;
  }
  return false;
}
function skipLeftoverElements($this, descriptor) {
  while (!($this.hv(descriptor) === -1)) {
  }
}
function checkLeadingComma($this) {
  if ($this.x1b_1.o1h() === 4) {
    $this.x1b_1.j1g('Unexpected leading comma');
  }
}
function decodeMapIndex($this) {
  var hasComma = false;
  var decodingKey = !(($this.z1b_1 % 2 | 0) === 0);
  if (decodingKey) {
    if (!($this.z1b_1 === -1)) {
      hasComma = $this.x1b_1.b1j();
    }
  } else {
    $this.x1b_1.a1j(_Char___init__impl__6a9atx(58));
  }
  var tmp;
  if ($this.x1b_1.p1h()) {
    if (decodingKey) {
      if ($this.z1b_1 === -1) {
        var tmp0 = $this.x1b_1;
        // Inline function 'kotlinx.serialization.json.internal.AbstractJsonLexer.require' call
        var condition = !hasComma;
        var position = tmp0.d1c_1;
        if (!condition) {
          var tmp$ret$0 = 'Unexpected leading comma';
          tmp0.j1g(tmp$ret$0, position);
        }
      } else {
        var tmp0_0 = $this.x1b_1;
        // Inline function 'kotlinx.serialization.json.internal.AbstractJsonLexer.require' call
        var condition_0 = hasComma;
        var position_0 = tmp0_0.d1c_1;
        if (!condition_0) {
          var tmp$ret$2 = 'Expected comma after the key-value pair';
          tmp0_0.j1g(tmp$ret$2, position_0);
        }
      }
    }
    $this.z1b_1 = $this.z1b_1 + 1 | 0;
    tmp = $this.z1b_1;
  } else {
    if (hasComma && !$this.v1b_1.o1b_1.p1d_1) {
      invalidTrailingComma($this.x1b_1);
    }
    tmp = -1;
  }
  return tmp;
}
function coerceInputValue($this, descriptor, index) {
  var tmp0 = $this.v1b_1;
  var tmp$ret$1;
  $l$block_2: {
    // Inline function 'kotlinx.serialization.json.internal.tryCoerceValue' call
    var isOptional = descriptor.gt(index);
    var elementDescriptor = descriptor.ft(index);
    var tmp;
    if (isOptional && !elementDescriptor.rs()) {
      tmp = $this.x1b_1.c1j(true);
    } else {
      tmp = false;
    }
    if (tmp) {
      tmp$ret$1 = true;
      break $l$block_2;
    }
    if (equals(elementDescriptor.ys(), ENUM_getInstance())) {
      var tmp_0;
      if (elementDescriptor.rs()) {
        tmp_0 = $this.x1b_1.c1j(false);
      } else {
        tmp_0 = false;
      }
      if (tmp_0) {
        tmp$ret$1 = false;
        break $l$block_2;
      }
      var tmp0_elvis_lhs = $this.x1b_1.d1j($this.b1c_1.d1d_1);
      var tmp_1;
      if (tmp0_elvis_lhs == null) {
        tmp$ret$1 = false;
        break $l$block_2;
      } else {
        tmp_1 = tmp0_elvis_lhs;
      }
      var enumValue = tmp_1;
      var enumIndex = getJsonNameIndex(elementDescriptor, tmp0, enumValue);
      var coerceToNull = !tmp0.o1b_1.g1d_1 && elementDescriptor.rs();
      if (enumIndex === -3 && (isOptional || coerceToNull)) {
        $this.x1b_1.q1h();
        tmp$ret$1 = true;
        break $l$block_2;
      }
    }
    tmp$ret$1 = false;
  }
  return tmp$ret$1;
}
function decodeObjectIndex($this, descriptor) {
  var hasComma = $this.x1b_1.b1j();
  while ($this.x1b_1.p1h()) {
    hasComma = false;
    var key = decodeStringKey($this);
    $this.x1b_1.a1j(_Char___init__impl__6a9atx(58));
    var index = getJsonNameIndex(descriptor, $this.v1b_1, key);
    var tmp;
    if (!(index === -3)) {
      var tmp_0;
      if ($this.b1c_1.i1d_1 && coerceInputValue($this, descriptor, index)) {
        hasComma = $this.x1b_1.b1j();
        tmp_0 = false;
      } else {
        var tmp0_safe_receiver = $this.c1c_1;
        if (tmp0_safe_receiver == null)
          null;
        else {
          tmp0_safe_receiver.g1g(index);
        }
        return index;
      }
      tmp = tmp_0;
    } else {
      tmp = true;
    }
    var isUnknown = tmp;
    if (isUnknown) {
      hasComma = handleUnknown($this, descriptor, key);
    }
  }
  if (hasComma && !$this.v1b_1.o1b_1.p1d_1) {
    invalidTrailingComma($this.x1b_1);
  }
  var tmp1_safe_receiver = $this.c1c_1;
  var tmp2_elvis_lhs = tmp1_safe_receiver == null ? null : tmp1_safe_receiver.h1g();
  return tmp2_elvis_lhs == null ? -1 : tmp2_elvis_lhs;
}
function handleUnknown($this, descriptor, key) {
  if (ignoreUnknownKeys(descriptor, $this.v1b_1) || trySkip($this, $this.a1c_1, key)) {
    $this.x1b_1.f1j($this.b1c_1.d1d_1);
  } else {
    $this.x1b_1.e1c_1.v1g();
    $this.x1b_1.e1j(key);
  }
  return $this.x1b_1.b1j();
}
function decodeListIndex($this) {
  var hasComma = $this.x1b_1.b1j();
  var tmp;
  if ($this.x1b_1.p1h()) {
    if (!($this.z1b_1 === -1) && !hasComma) {
      $this.x1b_1.j1g('Expected end of the array or comma');
    }
    $this.z1b_1 = $this.z1b_1 + 1 | 0;
    tmp = $this.z1b_1;
  } else {
    if (hasComma && !$this.v1b_1.o1b_1.p1d_1) {
      invalidTrailingComma($this.x1b_1, 'array');
    }
    tmp = -1;
  }
  return tmp;
}
function decodeStringKey($this) {
  var tmp;
  if ($this.b1c_1.d1d_1) {
    tmp = $this.x1b_1.h1j();
  } else {
    tmp = $this.x1b_1.g1j();
  }
  return tmp;
}
function StreamingJsonDecoder(json, mode, lexer, descriptor, discriminatorHolder) {
  AbstractDecoder.call(this);
  this.v1b_1 = json;
  this.w1b_1 = mode;
  this.x1b_1 = lexer;
  this.y1b_1 = this.v1b_1.fv();
  this.z1b_1 = -1;
  this.a1c_1 = discriminatorHolder;
  this.b1c_1 = this.v1b_1.o1b_1;
  this.c1c_1 = this.b1c_1.g1d_1 ? null : new JsonElementMarker(descriptor);
}
protoOf(StreamingJsonDecoder).s1d = function () {
  return this.v1b_1;
};
protoOf(StreamingJsonDecoder).fv = function () {
  return this.y1b_1;
};
protoOf(StreamingJsonDecoder).t1d = function () {
  return (new JsonTreeReader(this.v1b_1.o1b_1, this.x1b_1)).s1h();
};
protoOf(StreamingJsonDecoder).qu = function (deserializer) {
  try {
    var tmp;
    if (!(deserializer instanceof AbstractPolymorphicSerializer)) {
      tmp = true;
    } else {
      tmp = this.v1b_1.o1b_1.j1d_1;
    }
    if (tmp) {
      return deserializer.kr(this);
    }
    var discriminator = classDiscriminator(deserializer.ir(), this.v1b_1);
    var tmp0_elvis_lhs = this.x1b_1.i1j(discriminator, this.b1c_1.d1d_1);
    var tmp_0;
    if (tmp0_elvis_lhs == null) {
      var tmp2 = isInterface(deserializer, DeserializationStrategy) ? deserializer : THROW_CCE();
      var tmp$ret$0;
      $l$block: {
        // Inline function 'kotlinx.serialization.json.internal.decodeSerializableValuePolymorphic' call
        var tmp_1;
        if (!(tmp2 instanceof AbstractPolymorphicSerializer)) {
          tmp_1 = true;
        } else {
          tmp_1 = this.s1d().o1b_1.j1d_1;
        }
        if (tmp_1) {
          tmp$ret$0 = tmp2.kr(this);
          break $l$block;
        }
        var discriminator_0 = classDiscriminator(tmp2.ir(), this.s1d());
        var tmp0 = this.t1d();
        // Inline function 'kotlinx.serialization.json.internal.cast' call
        var serialName = tmp2.ir().js();
        if (!(tmp0 instanceof JsonObject)) {
          var tmp_2 = getKClass(JsonObject).q();
          var tmp_3 = getKClassFromExpression(tmp0).q();
          var tmp$ret$1 = this.x1b_1.e1c_1.w1g();
          throw JsonDecodingException_0(-1, 'Expected ' + tmp_2 + ', but had ' + tmp_3 + ' as the serialized body of ' + serialName + ' at element: ' + tmp$ret$1, toString(tmp0));
        }
        var jsonTree = tmp0;
        var tmp0_safe_receiver = jsonTree.if(discriminator_0);
        var tmp1_safe_receiver = tmp0_safe_receiver == null ? null : get_jsonPrimitive(tmp0_safe_receiver);
        var type = tmp1_safe_receiver == null ? null : get_contentOrNull(tmp1_safe_receiver);
        var tmp_4;
        try {
          tmp_4 = findPolymorphicSerializer(tmp2, this, type);
        } catch ($p) {
          var tmp_5;
          if ($p instanceof SerializationException) {
            var it = $p;
            throw JsonDecodingException_0(-1, ensureNotNull(it.message), jsonTree.toString());
          } else {
            throw $p;
          }
        }
        var tmp_6 = tmp_4;
        var actualSerializer = isInterface(tmp_6, DeserializationStrategy) ? tmp_6 : THROW_CCE();
        tmp$ret$0 = readPolymorphicJson(this.s1d(), discriminator_0, jsonTree, actualSerializer);
      }
      return tmp$ret$0;
    } else {
      tmp_0 = tmp0_elvis_lhs;
    }
    var type_0 = tmp_0;
    var tmp_7;
    try {
      tmp_7 = findPolymorphicSerializer(deserializer, this, type_0);
    } catch ($p) {
      var tmp_8;
      if ($p instanceof SerializationException) {
        var it_0 = $p;
        var message = removeSuffix(substringBefore(ensureNotNull(it_0.message), _Char___init__impl__6a9atx(10)), '.');
        var hint = substringAfter(ensureNotNull(it_0.message), _Char___init__impl__6a9atx(10), '');
        this.x1b_1.j1g(message, VOID, hint);
      } else {
        throw $p;
      }
      tmp_7 = tmp_8;
    }
    var tmp_9 = tmp_7;
    var actualSerializer_0 = isInterface(tmp_9, DeserializationStrategy) ? tmp_9 : THROW_CCE();
    this.a1c_1 = new DiscriminatorHolder(discriminator);
    return actualSerializer_0.kr(this);
  } catch ($p) {
    if ($p instanceof MissingFieldException) {
      var e = $p;
      if (contains(ensureNotNull(e.message), 'at path'))
        throw e;
      throw new MissingFieldException(e.ls_1, plus(e.message, ' at path: ') + this.x1b_1.e1c_1.w1g(), e);
    } else {
      throw $p;
    }
  }
};
protoOf(StreamingJsonDecoder).ru = function (descriptor) {
  var newMode = switchMode(this.v1b_1, descriptor);
  this.x1b_1.e1c_1.r1g(descriptor);
  this.x1b_1.a1j(newMode.l1j_1);
  checkLeadingComma(this);
  var tmp;
  switch (newMode.a1_1) {
    case 1:
    case 2:
    case 3:
      tmp = new StreamingJsonDecoder(this.v1b_1, newMode, this.x1b_1, descriptor, this.a1c_1);
      break;
    default:
      var tmp_0;
      if (this.w1b_1.equals(newMode) && this.v1b_1.o1b_1.g1d_1) {
        tmp_0 = this;
      } else {
        tmp_0 = new StreamingJsonDecoder(this.v1b_1, newMode, this.x1b_1, descriptor, this.a1c_1);
      }

      tmp = tmp_0;
      break;
  }
  return tmp;
};
protoOf(StreamingJsonDecoder).su = function (descriptor) {
  if (descriptor.at() === 0 && ignoreUnknownKeys(descriptor, this.v1b_1)) {
    skipLeftoverElements(this, descriptor);
  }
  if (this.x1b_1.b1j() && !this.v1b_1.o1b_1.p1d_1) {
    invalidTrailingComma(this.x1b_1, '');
  }
  this.x1b_1.a1j(this.w1b_1.m1j_1);
  this.x1b_1.e1c_1.v1g();
};
protoOf(StreamingJsonDecoder).cu = function () {
  var tmp;
  var tmp0_safe_receiver = this.c1c_1;
  var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.f1g_1;
  if (!(tmp1_elvis_lhs == null ? false : tmp1_elvis_lhs)) {
    tmp = !this.x1b_1.n1j();
  } else {
    tmp = false;
  }
  return tmp;
};
protoOf(StreamingJsonDecoder).du = function () {
  return null;
};
protoOf(StreamingJsonDecoder).dv = function (descriptor, index, deserializer, previousValue) {
  var isMapKey = this.w1b_1.equals(WriteMode_MAP_getInstance()) && (index & 1) === 0;
  if (isMapKey) {
    this.x1b_1.e1c_1.u1g();
  }
  var value = protoOf(AbstractDecoder).dv.call(this, descriptor, index, deserializer, previousValue);
  if (isMapKey) {
    this.x1b_1.e1c_1.t1g(value);
  }
  return value;
};
protoOf(StreamingJsonDecoder).hv = function (descriptor) {
  var index;
  switch (this.w1b_1.a1_1) {
    case 0:
      index = decodeObjectIndex(this, descriptor);
      break;
    case 2:
      index = decodeMapIndex(this);
      break;
    default:
      index = decodeListIndex(this);
      break;
  }
  if (!this.w1b_1.equals(WriteMode_MAP_getInstance())) {
    this.x1b_1.e1c_1.s1g(index);
  }
  return index;
};
protoOf(StreamingJsonDecoder).eu = function () {
  return this.x1b_1.o1j();
};
protoOf(StreamingJsonDecoder).fu = function () {
  var value = this.x1b_1.p1j();
  if (!equalsLong(value, fromInt(convertToByte(value)))) {
    this.x1b_1.j1g("Failed to parse byte for input '" + value.toString() + "'");
  }
  return convertToByte(value);
};
protoOf(StreamingJsonDecoder).gu = function () {
  var value = this.x1b_1.p1j();
  if (!equalsLong(value, fromInt(convertToShort(value)))) {
    this.x1b_1.j1g("Failed to parse short for input '" + value.toString() + "'");
  }
  return convertToShort(value);
};
protoOf(StreamingJsonDecoder).hu = function () {
  var value = this.x1b_1.p1j();
  if (!equalsLong(value, fromInt(convertToInt(value)))) {
    this.x1b_1.j1g("Failed to parse int for input '" + value.toString() + "'");
  }
  return convertToInt(value);
};
protoOf(StreamingJsonDecoder).iu = function () {
  return this.x1b_1.p1j();
};
protoOf(StreamingJsonDecoder).ju = function () {
  var tmp0 = this.x1b_1;
  var tmp$ret$4;
  $l$block: {
    // Inline function 'kotlinx.serialization.json.internal.parseString' call
    var input = tmp0.r1h();
    try {
      // Inline function 'kotlin.text.toFloat' call
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      tmp$ret$4 = toDouble(input);
      break $l$block;
    } catch ($p) {
      if ($p instanceof IllegalArgumentException) {
        var e = $p;
        tmp0.j1g("Failed to parse type '" + 'float' + "' for input '" + input + "'");
      } else {
        throw $p;
      }
    }
  }
  var result = tmp$ret$4;
  var specialFp = this.v1b_1.o1b_1.l1d_1;
  if (specialFp || isFinite(result))
    return result;
  throwInvalidFloatingPointDecoded(this.x1b_1, result);
};
protoOf(StreamingJsonDecoder).ku = function () {
  var tmp0 = this.x1b_1;
  var tmp$ret$1;
  $l$block: {
    // Inline function 'kotlinx.serialization.json.internal.parseString' call
    var input = tmp0.r1h();
    try {
      tmp$ret$1 = toDouble(input);
      break $l$block;
    } catch ($p) {
      if ($p instanceof IllegalArgumentException) {
        var e = $p;
        tmp0.j1g("Failed to parse type '" + 'double' + "' for input '" + input + "'");
      } else {
        throw $p;
      }
    }
  }
  var result = tmp$ret$1;
  var specialFp = this.v1b_1.o1b_1.l1d_1;
  if (specialFp || isFinite_0(result))
    return result;
  throwInvalidFloatingPointDecoded(this.x1b_1, result);
};
protoOf(StreamingJsonDecoder).lu = function () {
  var string = this.x1b_1.r1h();
  if (!(string.length === 1)) {
    this.x1b_1.j1g("Expected single char, but got '" + string + "'");
  }
  return charCodeAt(string, 0);
};
protoOf(StreamingJsonDecoder).mu = function () {
  var tmp;
  if (this.b1c_1.d1d_1) {
    tmp = this.x1b_1.h1j();
  } else {
    tmp = this.x1b_1.q1h();
  }
  return tmp;
};
protoOf(StreamingJsonDecoder).ou = function (descriptor) {
  return get_isUnsignedNumber(descriptor) ? new JsonDecoderForUnsignedTypes(this.x1b_1, this.v1b_1) : protoOf(AbstractDecoder).ou.call(this, descriptor);
};
protoOf(StreamingJsonDecoder).nu = function (enumDescriptor) {
  return getJsonNameIndexOrThrow(enumDescriptor, this.v1b_1, this.mu(), ' at path ' + this.x1b_1.e1c_1.w1g());
};
function JsonDecoderForUnsignedTypes(lexer, json) {
  AbstractDecoder.call(this);
  this.q1j_1 = lexer;
  this.r1j_1 = json.fv();
}
protoOf(JsonDecoderForUnsignedTypes).fv = function () {
  return this.r1j_1;
};
protoOf(JsonDecoderForUnsignedTypes).hv = function (descriptor) {
  var message = 'unsupported';
  throw IllegalStateException_init_$Create$(toString(message));
};
protoOf(JsonDecoderForUnsignedTypes).hu = function () {
  var tmp0 = this.q1j_1;
  var tmp$ret$2;
  $l$block: {
    // Inline function 'kotlinx.serialization.json.internal.parseString' call
    var input = tmp0.r1h();
    try {
      // Inline function 'kotlin.UInt.toInt' call
      var this_0 = toUInt(input);
      tmp$ret$2 = _UInt___get_data__impl__f0vqqw(this_0);
      break $l$block;
    } catch ($p) {
      if ($p instanceof IllegalArgumentException) {
        var e = $p;
        tmp0.j1g("Failed to parse type '" + 'UInt' + "' for input '" + input + "'");
      } else {
        throw $p;
      }
    }
  }
  return tmp$ret$2;
};
protoOf(JsonDecoderForUnsignedTypes).iu = function () {
  var tmp0 = this.q1j_1;
  var tmp$ret$2;
  $l$block: {
    // Inline function 'kotlinx.serialization.json.internal.parseString' call
    var input = tmp0.r1h();
    try {
      // Inline function 'kotlin.ULong.toLong' call
      var this_0 = toULong(input);
      tmp$ret$2 = _ULong___get_data__impl__fggpzb(this_0);
      break $l$block;
    } catch ($p) {
      if ($p instanceof IllegalArgumentException) {
        var e = $p;
        tmp0.j1g("Failed to parse type '" + 'ULong' + "' for input '" + input + "'");
      } else {
        throw $p;
      }
    }
  }
  return tmp$ret$2;
};
protoOf(JsonDecoderForUnsignedTypes).fu = function () {
  var tmp0 = this.q1j_1;
  var tmp$ret$2;
  $l$block: {
    // Inline function 'kotlinx.serialization.json.internal.parseString' call
    var input = tmp0.r1h();
    try {
      // Inline function 'kotlin.UByte.toByte' call
      var this_0 = toUByte(input);
      tmp$ret$2 = _UByte___get_data__impl__jof9qr(this_0);
      break $l$block;
    } catch ($p) {
      if ($p instanceof IllegalArgumentException) {
        var e = $p;
        tmp0.j1g("Failed to parse type '" + 'UByte' + "' for input '" + input + "'");
      } else {
        throw $p;
      }
    }
  }
  return tmp$ret$2;
};
protoOf(JsonDecoderForUnsignedTypes).gu = function () {
  var tmp0 = this.q1j_1;
  var tmp$ret$2;
  $l$block: {
    // Inline function 'kotlinx.serialization.json.internal.parseString' call
    var input = tmp0.r1h();
    try {
      // Inline function 'kotlin.UShort.toShort' call
      var this_0 = toUShort(input);
      tmp$ret$2 = _UShort___get_data__impl__g0245(this_0);
      break $l$block;
    } catch ($p) {
      if ($p instanceof IllegalArgumentException) {
        var e = $p;
        tmp0.j1g("Failed to parse type '" + 'UShort' + "' for input '" + input + "'");
      } else {
        throw $p;
      }
    }
  }
  return tmp$ret$2;
};
function get_unsignedNumberDescriptors() {
  _init_properties_StreamingJsonEncoder_kt__pn1bsi();
  return unsignedNumberDescriptors;
}
var unsignedNumberDescriptors;
function StreamingJsonEncoder_init_$Init$(output, json, mode, modeReuseCache, $this) {
  StreamingJsonEncoder.call($this, Composer_0(output, json), json, mode, modeReuseCache);
  return $this;
}
function StreamingJsonEncoder_init_$Create$(output, json, mode, modeReuseCache) {
  return StreamingJsonEncoder_init_$Init$(output, json, mode, modeReuseCache, objectCreate(protoOf(StreamingJsonEncoder)));
}
function encodeTypeInfo($this, discriminator, serialName) {
  $this.a1h_1.d1f();
  $this.uv(discriminator);
  $this.a1h_1.g1f(_Char___init__impl__6a9atx(58));
  $this.a1h_1.f1f();
  $this.uv(serialName);
}
function StreamingJsonEncoder(composer, json, mode, modeReuseCache) {
  AbstractEncoder.call(this);
  this.a1h_1 = composer;
  this.b1h_1 = json;
  this.c1h_1 = mode;
  this.d1h_1 = modeReuseCache;
  this.e1h_1 = this.b1h_1.fv();
  this.f1h_1 = this.b1h_1.o1b_1;
  this.g1h_1 = false;
  this.h1h_1 = null;
  this.i1h_1 = null;
  var i = this.c1h_1.a1_1;
  if (!(this.d1h_1 == null)) {
    if (!(this.d1h_1[i] === null) || !(this.d1h_1[i] === this)) {
      this.d1h_1[i] = this;
    }
  }
}
protoOf(StreamingJsonEncoder).s1d = function () {
  return this.b1h_1;
};
protoOf(StreamingJsonEncoder).fv = function () {
  return this.e1h_1;
};
protoOf(StreamingJsonEncoder).iw = function (serializer, value) {
  $l$block: {
    // Inline function 'kotlinx.serialization.json.internal.encodePolymorphically' call
    if (this.s1d().o1b_1.j1d_1) {
      serializer.jr(this, value);
      break $l$block;
    }
    var isPolymorphicSerializer = serializer instanceof AbstractPolymorphicSerializer;
    var tmp;
    if (isPolymorphicSerializer) {
      tmp = !this.s1d().o1b_1.r1d_1.equals(ClassDiscriminatorMode_NONE_getInstance());
    } else {
      var tmp_0;
      switch (this.s1d().o1b_1.r1d_1.a1_1) {
        case 0:
        case 2:
          tmp_0 = false;
          break;
        case 1:
          // Inline function 'kotlin.let' call

          var it = serializer.ir().ys();
          tmp_0 = equals(it, CLASS_getInstance()) || equals(it, OBJECT_getInstance());
          break;
        default:
          noWhenBranchMatchedException();
          break;
      }
      tmp = tmp_0;
    }
    var needDiscriminator = tmp;
    var baseClassDiscriminator = needDiscriminator ? classDiscriminator(serializer.ir(), this.s1d()) : null;
    var tmp_1;
    if (isPolymorphicSerializer) {
      var casted = serializer instanceof AbstractPolymorphicSerializer ? serializer : THROW_CCE();
      $l$block_0: {
        // Inline function 'kotlin.requireNotNull' call
        if (value == null) {
          var message = 'Value for serializer ' + toString(serializer.ir()) + ' should always be non-null. Please report issue to the kotlinx.serialization tracker.';
          throw IllegalArgumentException_init_$Create$(toString(message));
        } else {
          break $l$block_0;
        }
      }
      var actual = findPolymorphicSerializer_0(casted, this, value);
      if (!(baseClassDiscriminator == null)) {
        access$validateIfSealed$tPolymorphicKt(serializer, actual, baseClassDiscriminator);
        checkKind_0(actual.ir().ys());
      }
      tmp_1 = isInterface(actual, SerializationStrategy) ? actual : THROW_CCE();
    } else {
      tmp_1 = serializer;
    }
    var actualSerializer = tmp_1;
    if (!(baseClassDiscriminator == null)) {
      var serialName = actualSerializer.ir().js();
      this.h1h_1 = baseClassDiscriminator;
      this.i1h_1 = serialName;
    }
    actualSerializer.jr(this, value);
  }
};
protoOf(StreamingJsonEncoder).ru = function (descriptor) {
  var newMode = switchMode(this.b1h_1, descriptor);
  if (!(newMode.l1j_1 === _Char___init__impl__6a9atx(0))) {
    this.a1h_1.g1f(newMode.l1j_1);
    this.a1h_1.b1f();
  }
  var discriminator = this.h1h_1;
  if (!(discriminator == null)) {
    var tmp0_elvis_lhs = this.i1h_1;
    encodeTypeInfo(this, discriminator, tmp0_elvis_lhs == null ? descriptor.js() : tmp0_elvis_lhs);
    this.h1h_1 = null;
    this.i1h_1 = null;
  }
  if (this.c1h_1.equals(newMode)) {
    return this;
  }
  var tmp1_safe_receiver = this.d1h_1;
  var tmp2_elvis_lhs = tmp1_safe_receiver == null ? null : tmp1_safe_receiver[newMode.a1_1];
  return tmp2_elvis_lhs == null ? new StreamingJsonEncoder(this.a1h_1, this.b1h_1, newMode, this.d1h_1) : tmp2_elvis_lhs;
};
protoOf(StreamingJsonEncoder).su = function (descriptor) {
  if (!(this.c1h_1.m1j_1 === _Char___init__impl__6a9atx(0))) {
    this.a1h_1.c1f();
    this.a1h_1.e1f();
    this.a1h_1.g1f(this.c1h_1.m1j_1);
  }
};
protoOf(StreamingJsonEncoder).jv = function (descriptor, index) {
  switch (this.c1h_1.a1_1) {
    case 1:
      if (!this.a1h_1.a1f_1) {
        this.a1h_1.g1f(_Char___init__impl__6a9atx(44));
      }

      this.a1h_1.d1f();
      break;
    case 2:
      if (!this.a1h_1.a1f_1) {
        var tmp = this;
        var tmp_0;
        if ((index % 2 | 0) === 0) {
          this.a1h_1.g1f(_Char___init__impl__6a9atx(44));
          this.a1h_1.d1f();
          tmp_0 = true;
        } else {
          this.a1h_1.g1f(_Char___init__impl__6a9atx(58));
          this.a1h_1.f1f();
          tmp_0 = false;
        }
        tmp.g1h_1 = tmp_0;
      } else {
        this.g1h_1 = true;
        this.a1h_1.d1f();
      }

      break;
    case 3:
      if (index === 0)
        this.g1h_1 = true;
      if (index === 1) {
        this.a1h_1.g1f(_Char___init__impl__6a9atx(44));
        this.a1h_1.f1f();
        this.g1h_1 = false;
      }

      break;
    default:
      if (!this.a1h_1.a1f_1) {
        this.a1h_1.g1f(_Char___init__impl__6a9atx(44));
      }

      this.a1h_1.d1f();
      this.uv(getJsonElementName(descriptor, this.b1h_1, index));
      this.a1h_1.g1f(_Char___init__impl__6a9atx(58));
      this.a1h_1.f1f();
      break;
  }
  return true;
};
protoOf(StreamingJsonEncoder).wv = function (descriptor) {
  var tmp;
  if (get_isUnsignedNumber(descriptor)) {
    // Inline function 'kotlinx.serialization.json.internal.StreamingJsonEncoder.composerAs' call
    var tmp_0;
    var tmp_1 = this.a1h_1;
    if (tmp_1 instanceof ComposerForUnsignedNumbers) {
      tmp_0 = this.a1h_1;
    } else {
      var tmp0 = this.a1h_1.z1e_1;
      var p1 = this.g1h_1;
      tmp_0 = new ComposerForUnsignedNumbers(tmp0, p1);
    }
    var tmp$ret$1 = tmp_0;
    tmp = new StreamingJsonEncoder(tmp$ret$1, this.b1h_1, this.c1h_1, null);
  } else if (get_isUnquotedLiteral(descriptor)) {
    // Inline function 'kotlinx.serialization.json.internal.StreamingJsonEncoder.composerAs' call
    var tmp_2;
    var tmp_3 = this.a1h_1;
    if (tmp_3 instanceof ComposerForUnquotedLiterals) {
      tmp_2 = this.a1h_1;
    } else {
      var tmp0_0 = this.a1h_1.z1e_1;
      var p1_0 = this.g1h_1;
      tmp_2 = new ComposerForUnquotedLiterals(tmp0_0, p1_0);
    }
    var tmp$ret$3 = tmp_2;
    tmp = new StreamingJsonEncoder(tmp$ret$3, this.b1h_1, this.c1h_1, null);
  } else if (!(this.h1h_1 == null)) {
    // Inline function 'kotlin.apply' call
    this.i1h_1 = descriptor.js();
    tmp = this;
  } else {
    tmp = protoOf(AbstractEncoder).wv.call(this, descriptor);
  }
  return tmp;
};
protoOf(StreamingJsonEncoder).lv = function () {
  this.a1h_1.i1f('null');
};
protoOf(StreamingJsonEncoder).mv = function (value) {
  if (this.g1h_1) {
    this.uv(value.toString());
  } else {
    this.a1h_1.r1f(value);
  }
};
protoOf(StreamingJsonEncoder).nv = function (value) {
  if (this.g1h_1) {
    this.uv(value.toString());
  } else {
    this.a1h_1.m1f(value);
  }
};
protoOf(StreamingJsonEncoder).ov = function (value) {
  if (this.g1h_1) {
    this.uv(value.toString());
  } else {
    this.a1h_1.o1f(value);
  }
};
protoOf(StreamingJsonEncoder).pv = function (value) {
  if (this.g1h_1) {
    this.uv(value.toString());
  } else {
    this.a1h_1.p1f(value);
  }
};
protoOf(StreamingJsonEncoder).qv = function (value) {
  if (this.g1h_1) {
    this.uv(value.toString());
  } else {
    this.a1h_1.q1f(value);
  }
};
protoOf(StreamingJsonEncoder).rv = function (value) {
  if (this.g1h_1) {
    this.uv(value.toString());
  } else {
    this.a1h_1.k1f(value);
  }
  if (!this.f1h_1.l1d_1 && !isFinite(value)) {
    throw InvalidFloatingPointEncoded(value, toString(this.a1h_1.z1e_1));
  }
};
protoOf(StreamingJsonEncoder).sv = function (value) {
  if (this.g1h_1) {
    this.uv(value.toString());
  } else {
    this.a1h_1.l1f(value);
  }
  if (!this.f1h_1.l1d_1 && !isFinite_0(value)) {
    throw InvalidFloatingPointEncoded(value, toString(this.a1h_1.z1e_1));
  }
};
protoOf(StreamingJsonEncoder).tv = function (value) {
  this.uv(toString_1(value));
};
protoOf(StreamingJsonEncoder).uv = function (value) {
  return this.a1h_1.s1f(value);
};
protoOf(StreamingJsonEncoder).vv = function (enumDescriptor, index) {
  this.uv(enumDescriptor.ct(index));
};
function get_isUnsignedNumber(_this__u8e3s4) {
  _init_properties_StreamingJsonEncoder_kt__pn1bsi();
  return _this__u8e3s4.zs() && get_unsignedNumberDescriptors().a3(_this__u8e3s4);
}
function get_isUnquotedLiteral(_this__u8e3s4) {
  _init_properties_StreamingJsonEncoder_kt__pn1bsi();
  return _this__u8e3s4.zs() && equals(_this__u8e3s4, get_jsonUnquotedLiteralDescriptor());
}
var properties_initialized_StreamingJsonEncoder_kt_6ifwwk;
function _init_properties_StreamingJsonEncoder_kt__pn1bsi() {
  if (!properties_initialized_StreamingJsonEncoder_kt_6ifwwk) {
    properties_initialized_StreamingJsonEncoder_kt_6ifwwk = true;
    unsignedNumberDescriptors = setOf([serializer_1(Companion_getInstance_0()).ir(), serializer_0(Companion_getInstance()).ir(), serializer_2(Companion_getInstance_1()).ir(), serializer_3(Companion_getInstance_2()).ir()]);
  }
}
function get_ESCAPE_STRINGS() {
  _init_properties_StringOps_kt__fcy1db();
  return ESCAPE_STRINGS;
}
var ESCAPE_STRINGS;
var ESCAPE_MARKERS;
function toHexChar(i) {
  _init_properties_StringOps_kt__fcy1db();
  var d = i & 15;
  var tmp;
  if (d < 10) {
    // Inline function 'kotlin.code' call
    var this_0 = _Char___init__impl__6a9atx(48);
    var tmp$ret$0 = Char__toInt_impl_vasixd(this_0);
    tmp = numberToChar(d + tmp$ret$0 | 0);
  } else {
    var tmp_0 = d - 10 | 0;
    // Inline function 'kotlin.code' call
    var this_1 = _Char___init__impl__6a9atx(97);
    var tmp$ret$1 = Char__toInt_impl_vasixd(this_1);
    tmp = numberToChar(tmp_0 + tmp$ret$1 | 0);
  }
  return tmp;
}
function printQuoted(_this__u8e3s4, value) {
  _init_properties_StringOps_kt__fcy1db();
  _this__u8e3s4.u(_Char___init__impl__6a9atx(34));
  var lastPos = 0;
  var inductionVariable = 0;
  var last = charSequenceLength(value) - 1 | 0;
  if (inductionVariable <= last)
    do {
      var i = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      // Inline function 'kotlin.code' call
      var this_0 = charCodeAt(value, i);
      var c = Char__toInt_impl_vasixd(this_0);
      if (c < get_ESCAPE_STRINGS().length && !(get_ESCAPE_STRINGS()[c] == null)) {
        _this__u8e3s4.xd(value, lastPos, i);
        _this__u8e3s4.s(get_ESCAPE_STRINGS()[c]);
        lastPos = i + 1 | 0;
      }
    }
     while (inductionVariable <= last);
  if (!(lastPos === 0))
    _this__u8e3s4.xd(value, lastPos, value.length);
  else
    _this__u8e3s4.s(value);
  _this__u8e3s4.u(_Char___init__impl__6a9atx(34));
}
function toBooleanStrictOrNull_0(_this__u8e3s4) {
  _init_properties_StringOps_kt__fcy1db();
  return equals_0(_this__u8e3s4, 'true', true) ? true : equals_0(_this__u8e3s4, 'false', true) ? false : null;
}
var properties_initialized_StringOps_kt_wzaea7;
function _init_properties_StringOps_kt__fcy1db() {
  if (!properties_initialized_StringOps_kt_wzaea7) {
    properties_initialized_StringOps_kt_wzaea7 = true;
    // Inline function 'kotlin.arrayOfNulls' call
    // Inline function 'kotlin.apply' call
    var this_0 = Array(93);
    var inductionVariable = 0;
    if (inductionVariable <= 31)
      do {
        var c = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var c1 = toHexChar(c >> 12);
        var c2 = toHexChar(c >> 8);
        var c3 = toHexChar(c >> 4);
        var c4 = toHexChar(c);
        this_0[c] = '\\u' + toString_1(c1) + toString_1(c2) + toString_1(c3) + toString_1(c4);
      }
       while (inductionVariable <= 31);
    // Inline function 'kotlin.code' call
    var this_1 = _Char___init__impl__6a9atx(34);
    this_0[Char__toInt_impl_vasixd(this_1)] = '\\"';
    // Inline function 'kotlin.code' call
    var this_2 = _Char___init__impl__6a9atx(92);
    this_0[Char__toInt_impl_vasixd(this_2)] = '\\\\';
    // Inline function 'kotlin.code' call
    var this_3 = _Char___init__impl__6a9atx(9);
    this_0[Char__toInt_impl_vasixd(this_3)] = '\\t';
    // Inline function 'kotlin.code' call
    var this_4 = _Char___init__impl__6a9atx(8);
    this_0[Char__toInt_impl_vasixd(this_4)] = '\\b';
    // Inline function 'kotlin.code' call
    var this_5 = _Char___init__impl__6a9atx(10);
    this_0[Char__toInt_impl_vasixd(this_5)] = '\\n';
    // Inline function 'kotlin.code' call
    var this_6 = _Char___init__impl__6a9atx(13);
    this_0[Char__toInt_impl_vasixd(this_6)] = '\\r';
    this_0[12] = '\\f';
    ESCAPE_STRINGS = this_0;
    // Inline function 'kotlin.apply' call
    var this_7 = new Int8Array(93);
    var inductionVariable_0 = 0;
    if (inductionVariable_0 <= 31)
      do {
        var c_0 = inductionVariable_0;
        inductionVariable_0 = inductionVariable_0 + 1 | 0;
        this_7[c_0] = 1;
      }
       while (inductionVariable_0 <= 31);
    // Inline function 'kotlin.code' call
    var this_8 = _Char___init__impl__6a9atx(34);
    var tmp = Char__toInt_impl_vasixd(this_8);
    // Inline function 'kotlin.code' call
    var this_9 = _Char___init__impl__6a9atx(34);
    var tmp$ret$1 = Char__toInt_impl_vasixd(this_9);
    this_7[tmp] = toByte(tmp$ret$1);
    // Inline function 'kotlin.code' call
    var this_10 = _Char___init__impl__6a9atx(92);
    var tmp_0 = Char__toInt_impl_vasixd(this_10);
    // Inline function 'kotlin.code' call
    var this_11 = _Char___init__impl__6a9atx(92);
    var tmp$ret$3 = Char__toInt_impl_vasixd(this_11);
    this_7[tmp_0] = toByte(tmp$ret$3);
    // Inline function 'kotlin.code' call
    var this_12 = _Char___init__impl__6a9atx(9);
    var tmp_1 = Char__toInt_impl_vasixd(this_12);
    // Inline function 'kotlin.code' call
    var this_13 = _Char___init__impl__6a9atx(116);
    var tmp$ret$5 = Char__toInt_impl_vasixd(this_13);
    this_7[tmp_1] = toByte(tmp$ret$5);
    // Inline function 'kotlin.code' call
    var this_14 = _Char___init__impl__6a9atx(8);
    var tmp_2 = Char__toInt_impl_vasixd(this_14);
    // Inline function 'kotlin.code' call
    var this_15 = _Char___init__impl__6a9atx(98);
    var tmp$ret$7 = Char__toInt_impl_vasixd(this_15);
    this_7[tmp_2] = toByte(tmp$ret$7);
    // Inline function 'kotlin.code' call
    var this_16 = _Char___init__impl__6a9atx(10);
    var tmp_3 = Char__toInt_impl_vasixd(this_16);
    // Inline function 'kotlin.code' call
    var this_17 = _Char___init__impl__6a9atx(110);
    var tmp$ret$9 = Char__toInt_impl_vasixd(this_17);
    this_7[tmp_3] = toByte(tmp$ret$9);
    // Inline function 'kotlin.code' call
    var this_18 = _Char___init__impl__6a9atx(13);
    var tmp_4 = Char__toInt_impl_vasixd(this_18);
    // Inline function 'kotlin.code' call
    var this_19 = _Char___init__impl__6a9atx(114);
    var tmp$ret$11 = Char__toInt_impl_vasixd(this_19);
    this_7[tmp_4] = toByte(tmp$ret$11);
    // Inline function 'kotlin.code' call
    var this_20 = _Char___init__impl__6a9atx(102);
    var tmp$ret$12 = Char__toInt_impl_vasixd(this_20);
    this_7[12] = toByte(tmp$ret$12);
    ESCAPE_MARKERS = this_7;
  }
}
function unparsedPrimitive($this, literal, primitive, tag) {
  var type = startsWith(primitive, 'i') ? 'an ' + primitive : 'a ' + primitive;
  throw JsonDecodingException_0(-1, "Failed to parse literal '" + literal.toString() + "' as " + type + ' value at element: ' + $this.y1j(tag), toString($this.z1j()));
}
function AbstractJsonTreeDecoder(json, value, polymorphicDiscriminator) {
  polymorphicDiscriminator = polymorphicDiscriminator === VOID ? null : polymorphicDiscriminator;
  NamedValueDecoder.call(this);
  this.u1j_1 = json;
  this.v1j_1 = value;
  this.w1j_1 = polymorphicDiscriminator;
  this.x1j_1 = this.s1d().o1b_1;
}
protoOf(AbstractJsonTreeDecoder).s1d = function () {
  return this.u1j_1;
};
protoOf(AbstractJsonTreeDecoder).d2 = function () {
  return this.v1j_1;
};
protoOf(AbstractJsonTreeDecoder).fv = function () {
  return this.s1d().fv();
};
protoOf(AbstractJsonTreeDecoder).z1j = function () {
  var tmp0_safe_receiver = this.v18();
  var tmp;
  if (tmp0_safe_receiver == null) {
    tmp = null;
  } else {
    // Inline function 'kotlin.let' call
    tmp = this.a1k(tmp0_safe_receiver);
  }
  var tmp1_elvis_lhs = tmp;
  return tmp1_elvis_lhs == null ? this.d2() : tmp1_elvis_lhs;
};
protoOf(AbstractJsonTreeDecoder).y1j = function (currentTag) {
  return this.x18() + ('.' + currentTag);
};
protoOf(AbstractJsonTreeDecoder).t1d = function () {
  return this.z1j();
};
protoOf(AbstractJsonTreeDecoder).qu = function (deserializer) {
  var tmp$ret$0;
  $l$block: {
    // Inline function 'kotlinx.serialization.json.internal.decodeSerializableValuePolymorphic' call
    var tmp;
    if (!(deserializer instanceof AbstractPolymorphicSerializer)) {
      tmp = true;
    } else {
      tmp = this.s1d().o1b_1.j1d_1;
    }
    if (tmp) {
      tmp$ret$0 = deserializer.kr(this);
      break $l$block;
    }
    var discriminator = classDiscriminator(deserializer.ir(), this.s1d());
    var tmp0 = this.t1d();
    // Inline function 'kotlinx.serialization.json.internal.cast' call
    var serialName = deserializer.ir().js();
    if (!(tmp0 instanceof JsonObject)) {
      var tmp_0 = getKClass(JsonObject).q();
      var tmp_1 = getKClassFromExpression(tmp0).q();
      var tmp$ret$1 = this.x18();
      throw JsonDecodingException_0(-1, 'Expected ' + tmp_0 + ', but had ' + tmp_1 + ' as the serialized body of ' + serialName + ' at element: ' + tmp$ret$1, toString(tmp0));
    }
    var jsonTree = tmp0;
    var tmp0_safe_receiver = jsonTree.if(discriminator);
    var tmp1_safe_receiver = tmp0_safe_receiver == null ? null : get_jsonPrimitive(tmp0_safe_receiver);
    var type = tmp1_safe_receiver == null ? null : get_contentOrNull(tmp1_safe_receiver);
    var tmp_2;
    try {
      tmp_2 = findPolymorphicSerializer(deserializer, this, type);
    } catch ($p) {
      var tmp_3;
      if ($p instanceof SerializationException) {
        var it = $p;
        throw JsonDecodingException_0(-1, ensureNotNull(it.message), jsonTree.toString());
      } else {
        throw $p;
      }
    }
    var tmp_4 = tmp_2;
    var actualSerializer = isInterface(tmp_4, DeserializationStrategy) ? tmp_4 : THROW_CCE();
    tmp$ret$0 = readPolymorphicJson(this.s1d(), discriminator, jsonTree, actualSerializer);
  }
  return tmp$ret$0;
};
protoOf(AbstractJsonTreeDecoder).w18 = function (parentName, childName) {
  return childName;
};
protoOf(AbstractJsonTreeDecoder).ru = function (descriptor) {
  var currentObject = this.z1j();
  var tmp0_subject = descriptor.ys();
  var tmp;
  var tmp_0;
  if (equals(tmp0_subject, LIST_getInstance())) {
    tmp_0 = true;
  } else {
    tmp_0 = tmp0_subject instanceof PolymorphicKind;
  }
  if (tmp_0) {
    var tmp_1 = this.s1d();
    // Inline function 'kotlinx.serialization.json.internal.AbstractJsonTreeDecoder.cast' call
    // Inline function 'kotlinx.serialization.json.internal.cast' call
    var serialName = descriptor.js();
    if (!(currentObject instanceof JsonArray)) {
      var tmp_2 = getKClass(JsonArray).q();
      var tmp_3 = getKClassFromExpression(currentObject).q();
      var tmp$ret$0 = this.x18();
      throw JsonDecodingException_0(-1, 'Expected ' + tmp_2 + ', but had ' + tmp_3 + ' as the serialized body of ' + serialName + ' at element: ' + tmp$ret$0, toString(currentObject));
    }
    tmp = new JsonTreeListDecoder(tmp_1, currentObject);
  } else {
    if (equals(tmp0_subject, MAP_getInstance())) {
      // Inline function 'kotlinx.serialization.json.internal.selectMapMode' call
      var this_0 = this.s1d();
      var keyDescriptor = carrierDescriptor(descriptor.ft(0), this_0.fv());
      var keyKind = keyDescriptor.ys();
      var tmp_4;
      var tmp_5;
      if (keyKind instanceof PrimitiveKind) {
        tmp_5 = true;
      } else {
        tmp_5 = equals(keyKind, ENUM_getInstance());
      }
      if (tmp_5) {
        var tmp_6 = this.s1d();
        // Inline function 'kotlinx.serialization.json.internal.AbstractJsonTreeDecoder.cast' call
        // Inline function 'kotlinx.serialization.json.internal.cast' call
        var serialName_0 = descriptor.js();
        if (!(currentObject instanceof JsonObject)) {
          var tmp_7 = getKClass(JsonObject).q();
          var tmp_8 = getKClassFromExpression(currentObject).q();
          var tmp$ret$3 = this.x18();
          throw JsonDecodingException_0(-1, 'Expected ' + tmp_7 + ', but had ' + tmp_8 + ' as the serialized body of ' + serialName_0 + ' at element: ' + tmp$ret$3, toString(currentObject));
        }
        tmp_4 = new JsonTreeMapDecoder(tmp_6, currentObject);
      } else {
        if (this_0.o1b_1.e1d_1) {
          var tmp_9 = this.s1d();
          // Inline function 'kotlinx.serialization.json.internal.AbstractJsonTreeDecoder.cast' call
          // Inline function 'kotlinx.serialization.json.internal.cast' call
          var serialName_1 = descriptor.js();
          if (!(currentObject instanceof JsonArray)) {
            var tmp_10 = getKClass(JsonArray).q();
            var tmp_11 = getKClassFromExpression(currentObject).q();
            var tmp$ret$7 = this.x18();
            throw JsonDecodingException_0(-1, 'Expected ' + tmp_10 + ', but had ' + tmp_11 + ' as the serialized body of ' + serialName_1 + ' at element: ' + tmp$ret$7, toString(currentObject));
          }
          tmp_4 = new JsonTreeListDecoder(tmp_9, currentObject);
        } else {
          throw InvalidKeyKindException(keyDescriptor);
        }
      }
      tmp = tmp_4;
    } else {
      var tmp_12 = this.s1d();
      // Inline function 'kotlinx.serialization.json.internal.AbstractJsonTreeDecoder.cast' call
      // Inline function 'kotlinx.serialization.json.internal.cast' call
      var serialName_2 = descriptor.js();
      if (!(currentObject instanceof JsonObject)) {
        var tmp_13 = getKClass(JsonObject).q();
        var tmp_14 = getKClassFromExpression(currentObject).q();
        var tmp$ret$12 = this.x18();
        throw JsonDecodingException_0(-1, 'Expected ' + tmp_13 + ', but had ' + tmp_14 + ' as the serialized body of ' + serialName_2 + ' at element: ' + tmp$ret$12, toString(currentObject));
      }
      tmp = new JsonTreeDecoder(tmp_12, currentObject, this.w1j_1);
    }
  }
  return tmp;
};
protoOf(AbstractJsonTreeDecoder).su = function (descriptor) {
};
protoOf(AbstractJsonTreeDecoder).cu = function () {
  var tmp = this.z1j();
  return !(tmp instanceof JsonNull);
};
protoOf(AbstractJsonTreeDecoder).b1k = function (tag, enumDescriptor) {
  var tmp = this.s1d();
  // Inline function 'kotlinx.serialization.json.internal.AbstractJsonTreeDecoder.getPrimitiveValue' call
  var tmp2 = this.a1k(tag);
  // Inline function 'kotlinx.serialization.json.internal.AbstractJsonTreeDecoder.cast' call
  // Inline function 'kotlinx.serialization.json.internal.cast' call
  var serialName = enumDescriptor.js();
  if (!(tmp2 instanceof JsonPrimitive)) {
    var tmp_0 = getKClass(JsonPrimitive).q();
    var tmp_1 = getKClassFromExpression(tmp2).q();
    var tmp$ret$0 = this.y1j(tag);
    throw JsonDecodingException_0(-1, 'Expected ' + tmp_0 + ', but had ' + tmp_1 + ' as the serialized body of ' + serialName + ' at element: ' + tmp$ret$0, toString(tmp2));
  }
  return getJsonNameIndexOrThrow(enumDescriptor, tmp, tmp2.v1d());
};
protoOf(AbstractJsonTreeDecoder).j19 = function (tag, enumDescriptor) {
  return this.b1k((!(tag == null) ? typeof tag === 'string' : false) ? tag : THROW_CCE(), enumDescriptor);
};
protoOf(AbstractJsonTreeDecoder).c1k = function (tag) {
  return !(this.a1k(tag) === JsonNull_getInstance());
};
protoOf(AbstractJsonTreeDecoder).z18 = function (tag) {
  return this.c1k((!(tag == null) ? typeof tag === 'string' : false) ? tag : THROW_CCE());
};
protoOf(AbstractJsonTreeDecoder).d1k = function (tag) {
  var tmp$ret$4;
  $l$block: {
    // Inline function 'kotlinx.serialization.json.internal.AbstractJsonTreeDecoder.getPrimitiveValue' call
    // Inline function 'kotlinx.serialization.json.internal.AbstractJsonTreeDecoder.cast' call
    // Inline function 'kotlinx.serialization.json.internal.cast' call
    var value = this.a1k(tag);
    if (!(value instanceof JsonPrimitive)) {
      var tmp = getKClass(JsonPrimitive).q();
      var tmp_0 = getKClassFromExpression(value).q();
      var tmp$ret$0 = this.y1j(tag);
      throw JsonDecodingException_0(-1, 'Expected ' + tmp + ', but had ' + tmp_0 + ' as the serialized body of ' + 'boolean' + ' at element: ' + tmp$ret$0, toString(value));
    }
    var literal = value;
    try {
      var tmp0_elvis_lhs = get_booleanOrNull(literal);
      var tmp_1;
      if (tmp0_elvis_lhs == null) {
        unparsedPrimitive(this, literal, 'boolean', tag);
      } else {
        tmp_1 = tmp0_elvis_lhs;
      }
      tmp$ret$4 = tmp_1;
      break $l$block;
    } catch ($p) {
      if ($p instanceof IllegalArgumentException) {
        var e = $p;
        unparsedPrimitive(this, literal, 'boolean', tag);
      } else {
        throw $p;
      }
    }
  }
  return tmp$ret$4;
};
protoOf(AbstractJsonTreeDecoder).a19 = function (tag) {
  return this.d1k((!(tag == null) ? typeof tag === 'string' : false) ? tag : THROW_CCE());
};
protoOf(AbstractJsonTreeDecoder).e1k = function (tag) {
  var tmp$ret$5;
  $l$block: {
    // Inline function 'kotlinx.serialization.json.internal.AbstractJsonTreeDecoder.getPrimitiveValue' call
    // Inline function 'kotlinx.serialization.json.internal.AbstractJsonTreeDecoder.cast' call
    // Inline function 'kotlinx.serialization.json.internal.cast' call
    var value = this.a1k(tag);
    if (!(value instanceof JsonPrimitive)) {
      var tmp = getKClass(JsonPrimitive).q();
      var tmp_0 = getKClassFromExpression(value).q();
      var tmp$ret$0 = this.y1j(tag);
      throw JsonDecodingException_0(-1, 'Expected ' + tmp + ', but had ' + tmp_0 + ' as the serialized body of ' + 'byte' + ' at element: ' + tmp$ret$0, toString(value));
    }
    var literal = value;
    try {
      var result = parseLongImpl(literal);
      var tmp_1;
      // Inline function 'kotlin.ranges.contains' call
      var this_0 = numberRangeToNumber(-128, 127);
      if (contains_0(isInterface(this_0, ClosedRange) ? this_0 : THROW_CCE(), result)) {
        tmp_1 = convertToByte(result);
      } else {
        tmp_1 = null;
      }
      var tmp0_elvis_lhs = tmp_1;
      var tmp_2;
      if (tmp0_elvis_lhs == null) {
        unparsedPrimitive(this, literal, 'byte', tag);
      } else {
        tmp_2 = tmp0_elvis_lhs;
      }
      tmp$ret$5 = tmp_2;
      break $l$block;
    } catch ($p) {
      if ($p instanceof IllegalArgumentException) {
        var e = $p;
        unparsedPrimitive(this, literal, 'byte', tag);
      } else {
        throw $p;
      }
    }
  }
  return tmp$ret$5;
};
protoOf(AbstractJsonTreeDecoder).b19 = function (tag) {
  return this.e1k((!(tag == null) ? typeof tag === 'string' : false) ? tag : THROW_CCE());
};
protoOf(AbstractJsonTreeDecoder).f1k = function (tag) {
  var tmp$ret$5;
  $l$block: {
    // Inline function 'kotlinx.serialization.json.internal.AbstractJsonTreeDecoder.getPrimitiveValue' call
    // Inline function 'kotlinx.serialization.json.internal.AbstractJsonTreeDecoder.cast' call
    // Inline function 'kotlinx.serialization.json.internal.cast' call
    var value = this.a1k(tag);
    if (!(value instanceof JsonPrimitive)) {
      var tmp = getKClass(JsonPrimitive).q();
      var tmp_0 = getKClassFromExpression(value).q();
      var tmp$ret$0 = this.y1j(tag);
      throw JsonDecodingException_0(-1, 'Expected ' + tmp + ', but had ' + tmp_0 + ' as the serialized body of ' + 'short' + ' at element: ' + tmp$ret$0, toString(value));
    }
    var literal = value;
    try {
      var result = parseLongImpl(literal);
      var tmp_1;
      // Inline function 'kotlin.ranges.contains' call
      var this_0 = numberRangeToNumber(-32768, 32767);
      if (contains_0(isInterface(this_0, ClosedRange) ? this_0 : THROW_CCE(), result)) {
        tmp_1 = convertToShort(result);
      } else {
        tmp_1 = null;
      }
      var tmp0_elvis_lhs = tmp_1;
      var tmp_2;
      if (tmp0_elvis_lhs == null) {
        unparsedPrimitive(this, literal, 'short', tag);
      } else {
        tmp_2 = tmp0_elvis_lhs;
      }
      tmp$ret$5 = tmp_2;
      break $l$block;
    } catch ($p) {
      if ($p instanceof IllegalArgumentException) {
        var e = $p;
        unparsedPrimitive(this, literal, 'short', tag);
      } else {
        throw $p;
      }
    }
  }
  return tmp$ret$5;
};
protoOf(AbstractJsonTreeDecoder).c19 = function (tag) {
  return this.f1k((!(tag == null) ? typeof tag === 'string' : false) ? tag : THROW_CCE());
};
protoOf(AbstractJsonTreeDecoder).g1k = function (tag) {
  var tmp$ret$5;
  $l$block: {
    // Inline function 'kotlinx.serialization.json.internal.AbstractJsonTreeDecoder.getPrimitiveValue' call
    // Inline function 'kotlinx.serialization.json.internal.AbstractJsonTreeDecoder.cast' call
    // Inline function 'kotlinx.serialization.json.internal.cast' call
    var value = this.a1k(tag);
    if (!(value instanceof JsonPrimitive)) {
      var tmp = getKClass(JsonPrimitive).q();
      var tmp_0 = getKClassFromExpression(value).q();
      var tmp$ret$0 = this.y1j(tag);
      throw JsonDecodingException_0(-1, 'Expected ' + tmp + ', but had ' + tmp_0 + ' as the serialized body of ' + 'int' + ' at element: ' + tmp$ret$0, toString(value));
    }
    var literal = value;
    try {
      var result = parseLongImpl(literal);
      var tmp_1;
      // Inline function 'kotlin.ranges.contains' call
      var this_0 = numberRangeToNumber(-2147483648, 2147483647);
      if (contains_0(isInterface(this_0, ClosedRange) ? this_0 : THROW_CCE(), result)) {
        tmp_1 = convertToInt(result);
      } else {
        tmp_1 = null;
      }
      var tmp0_elvis_lhs = tmp_1;
      var tmp_2;
      if (tmp0_elvis_lhs == null) {
        unparsedPrimitive(this, literal, 'int', tag);
      } else {
        tmp_2 = tmp0_elvis_lhs;
      }
      tmp$ret$5 = tmp_2;
      break $l$block;
    } catch ($p) {
      if ($p instanceof IllegalArgumentException) {
        var e = $p;
        unparsedPrimitive(this, literal, 'int', tag);
      } else {
        throw $p;
      }
    }
  }
  return tmp$ret$5;
};
protoOf(AbstractJsonTreeDecoder).d19 = function (tag) {
  return this.g1k((!(tag == null) ? typeof tag === 'string' : false) ? tag : THROW_CCE());
};
protoOf(AbstractJsonTreeDecoder).h1k = function (tag) {
  var tmp$ret$4;
  $l$block: {
    // Inline function 'kotlinx.serialization.json.internal.AbstractJsonTreeDecoder.getPrimitiveValue' call
    // Inline function 'kotlinx.serialization.json.internal.AbstractJsonTreeDecoder.cast' call
    // Inline function 'kotlinx.serialization.json.internal.cast' call
    var value = this.a1k(tag);
    if (!(value instanceof JsonPrimitive)) {
      var tmp = getKClass(JsonPrimitive).q();
      var tmp_0 = getKClassFromExpression(value).q();
      var tmp$ret$0 = this.y1j(tag);
      throw JsonDecodingException_0(-1, 'Expected ' + tmp + ', but had ' + tmp_0 + ' as the serialized body of ' + 'long' + ' at element: ' + tmp$ret$0, toString(value));
    }
    var literal = value;
    try {
      var tmp0_elvis_lhs = parseLongImpl(literal);
      var tmp_1;
      if (tmp0_elvis_lhs == null) {
        unparsedPrimitive(this, literal, 'long', tag);
      } else {
        tmp_1 = tmp0_elvis_lhs;
      }
      tmp$ret$4 = tmp_1;
      break $l$block;
    } catch ($p) {
      if ($p instanceof IllegalArgumentException) {
        var e = $p;
        unparsedPrimitive(this, literal, 'long', tag);
      } else {
        throw $p;
      }
    }
  }
  return tmp$ret$4;
};
protoOf(AbstractJsonTreeDecoder).e19 = function (tag) {
  return this.h1k((!(tag == null) ? typeof tag === 'string' : false) ? tag : THROW_CCE());
};
protoOf(AbstractJsonTreeDecoder).i1k = function (tag) {
  var tmp$ret$4;
  $l$block: {
    // Inline function 'kotlinx.serialization.json.internal.AbstractJsonTreeDecoder.getPrimitiveValue' call
    // Inline function 'kotlinx.serialization.json.internal.AbstractJsonTreeDecoder.cast' call
    // Inline function 'kotlinx.serialization.json.internal.cast' call
    var value = this.a1k(tag);
    if (!(value instanceof JsonPrimitive)) {
      var tmp = getKClass(JsonPrimitive).q();
      var tmp_0 = getKClassFromExpression(value).q();
      var tmp$ret$0 = this.y1j(tag);
      throw JsonDecodingException_0(-1, 'Expected ' + tmp + ', but had ' + tmp_0 + ' as the serialized body of ' + 'float' + ' at element: ' + tmp$ret$0, toString(value));
    }
    var literal = value;
    try {
      var tmp0_elvis_lhs = get_float(literal);
      var tmp_1;
      if (tmp0_elvis_lhs == null) {
        unparsedPrimitive(this, literal, 'float', tag);
      } else {
        tmp_1 = tmp0_elvis_lhs;
      }
      tmp$ret$4 = tmp_1;
      break $l$block;
    } catch ($p) {
      if ($p instanceof IllegalArgumentException) {
        var e = $p;
        unparsedPrimitive(this, literal, 'float', tag);
      } else {
        throw $p;
      }
    }
  }
  var result = tmp$ret$4;
  var specialFp = this.s1d().o1b_1.l1d_1;
  if (specialFp || isFinite(result))
    return result;
  throw InvalidFloatingPointDecoded(result, tag, toString(this.z1j()));
};
protoOf(AbstractJsonTreeDecoder).f19 = function (tag) {
  return this.i1k((!(tag == null) ? typeof tag === 'string' : false) ? tag : THROW_CCE());
};
protoOf(AbstractJsonTreeDecoder).j1k = function (tag) {
  var tmp$ret$4;
  $l$block: {
    // Inline function 'kotlinx.serialization.json.internal.AbstractJsonTreeDecoder.getPrimitiveValue' call
    // Inline function 'kotlinx.serialization.json.internal.AbstractJsonTreeDecoder.cast' call
    // Inline function 'kotlinx.serialization.json.internal.cast' call
    var value = this.a1k(tag);
    if (!(value instanceof JsonPrimitive)) {
      var tmp = getKClass(JsonPrimitive).q();
      var tmp_0 = getKClassFromExpression(value).q();
      var tmp$ret$0 = this.y1j(tag);
      throw JsonDecodingException_0(-1, 'Expected ' + tmp + ', but had ' + tmp_0 + ' as the serialized body of ' + 'double' + ' at element: ' + tmp$ret$0, toString(value));
    }
    var literal = value;
    try {
      var tmp0_elvis_lhs = get_double(literal);
      var tmp_1;
      if (tmp0_elvis_lhs == null) {
        unparsedPrimitive(this, literal, 'double', tag);
      } else {
        tmp_1 = tmp0_elvis_lhs;
      }
      tmp$ret$4 = tmp_1;
      break $l$block;
    } catch ($p) {
      if ($p instanceof IllegalArgumentException) {
        var e = $p;
        unparsedPrimitive(this, literal, 'double', tag);
      } else {
        throw $p;
      }
    }
  }
  var result = tmp$ret$4;
  var specialFp = this.s1d().o1b_1.l1d_1;
  if (specialFp || isFinite_0(result))
    return result;
  throw InvalidFloatingPointDecoded(result, tag, toString(this.z1j()));
};
protoOf(AbstractJsonTreeDecoder).g19 = function (tag) {
  return this.j1k((!(tag == null) ? typeof tag === 'string' : false) ? tag : THROW_CCE());
};
protoOf(AbstractJsonTreeDecoder).k1k = function (tag) {
  var tmp$ret$4;
  $l$block: {
    // Inline function 'kotlinx.serialization.json.internal.AbstractJsonTreeDecoder.getPrimitiveValue' call
    // Inline function 'kotlinx.serialization.json.internal.AbstractJsonTreeDecoder.cast' call
    // Inline function 'kotlinx.serialization.json.internal.cast' call
    var value = this.a1k(tag);
    if (!(value instanceof JsonPrimitive)) {
      var tmp = getKClass(JsonPrimitive).q();
      var tmp_0 = getKClassFromExpression(value).q();
      var tmp$ret$0 = this.y1j(tag);
      throw JsonDecodingException_0(-1, 'Expected ' + tmp + ', but had ' + tmp_0 + ' as the serialized body of ' + 'char' + ' at element: ' + tmp$ret$0, toString(value));
    }
    var literal = value;
    try {
      var tmp0_elvis_lhs = new Char(single(literal.v1d()));
      var tmp_1;
      if (tmp0_elvis_lhs == null) {
        unparsedPrimitive(this, literal, 'char', tag);
      } else {
        tmp_1 = tmp0_elvis_lhs;
      }
      tmp$ret$4 = tmp_1.o2_1;
      break $l$block;
    } catch ($p) {
      if ($p instanceof IllegalArgumentException) {
        var e = $p;
        unparsedPrimitive(this, literal, 'char', tag);
      } else {
        throw $p;
      }
    }
  }
  return tmp$ret$4;
};
protoOf(AbstractJsonTreeDecoder).h19 = function (tag) {
  return this.k1k((!(tag == null) ? typeof tag === 'string' : false) ? tag : THROW_CCE());
};
protoOf(AbstractJsonTreeDecoder).l1k = function (tag) {
  // Inline function 'kotlinx.serialization.json.internal.AbstractJsonTreeDecoder.cast' call
  // Inline function 'kotlinx.serialization.json.internal.cast' call
  var value = this.a1k(tag);
  if (!(value instanceof JsonPrimitive)) {
    var tmp = getKClass(JsonPrimitive).q();
    var tmp_0 = getKClassFromExpression(value).q();
    var tmp$ret$0 = this.y1j(tag);
    throw JsonDecodingException_0(-1, 'Expected ' + tmp + ', but had ' + tmp_0 + ' as the serialized body of ' + 'string' + ' at element: ' + tmp$ret$0, toString(value));
  }
  var value_0 = value;
  if (!(value_0 instanceof JsonLiteral))
    throw JsonDecodingException_0(-1, "Expected string value for a non-null key '" + tag + "', got null literal instead at element: " + this.y1j(tag), toString(this.z1j()));
  if (!value_0.e1e_1 && !this.s1d().o1b_1.d1d_1) {
    throw JsonDecodingException_0(-1, "String literal for key '" + tag + "' should be quoted at element: " + this.y1j(tag) + ".\nUse 'isLenient = true' in 'Json {}' builder to accept non-compliant JSON.", toString(this.z1j()));
  }
  return value_0.g1e_1;
};
protoOf(AbstractJsonTreeDecoder).i19 = function (tag) {
  return this.l1k((!(tag == null) ? typeof tag === 'string' : false) ? tag : THROW_CCE());
};
protoOf(AbstractJsonTreeDecoder).m1k = function (tag, inlineDescriptor) {
  var tmp;
  if (get_isUnsignedNumber(inlineDescriptor)) {
    var tmp_0 = this.s1d();
    // Inline function 'kotlinx.serialization.json.internal.AbstractJsonTreeDecoder.getPrimitiveValue' call
    var tmp2 = this.a1k(tag);
    // Inline function 'kotlinx.serialization.json.internal.AbstractJsonTreeDecoder.cast' call
    // Inline function 'kotlinx.serialization.json.internal.cast' call
    var serialName = inlineDescriptor.js();
    if (!(tmp2 instanceof JsonPrimitive)) {
      var tmp_1 = getKClass(JsonPrimitive).q();
      var tmp_2 = getKClassFromExpression(tmp2).q();
      var tmp$ret$0 = this.y1j(tag);
      throw JsonDecodingException_0(-1, 'Expected ' + tmp_1 + ', but had ' + tmp_2 + ' as the serialized body of ' + serialName + ' at element: ' + tmp$ret$0, toString(tmp2));
    }
    var lexer = StringJsonLexer_0(tmp_0, tmp2.v1d());
    tmp = new JsonDecoderForUnsignedTypes(lexer, this.s1d());
  } else {
    tmp = protoOf(NamedValueDecoder).k19.call(this, tag, inlineDescriptor);
  }
  return tmp;
};
protoOf(AbstractJsonTreeDecoder).k19 = function (tag, inlineDescriptor) {
  return this.m1k((!(tag == null) ? typeof tag === 'string' : false) ? tag : THROW_CCE(), inlineDescriptor);
};
protoOf(AbstractJsonTreeDecoder).ou = function (descriptor) {
  return !(this.v18() == null) ? protoOf(NamedValueDecoder).ou.call(this, descriptor) : (new JsonPrimitiveDecoder(this.s1d(), this.d2(), this.w1j_1)).ou(descriptor);
};
function setForceNull($this, descriptor, index) {
  $this.w1k_1 = (!$this.s1d().o1b_1.g1d_1 && !descriptor.gt(index) && descriptor.ft(index).rs());
  return $this.w1k_1;
}
function JsonTreeDecoder(json, value, polymorphicDiscriminator, polyDescriptor) {
  polymorphicDiscriminator = polymorphicDiscriminator === VOID ? null : polymorphicDiscriminator;
  polyDescriptor = polyDescriptor === VOID ? null : polyDescriptor;
  AbstractJsonTreeDecoder.call(this, json, value, polymorphicDiscriminator);
  this.t1k_1 = value;
  this.u1k_1 = polyDescriptor;
  this.v1k_1 = 0;
  this.w1k_1 = false;
}
protoOf(JsonTreeDecoder).d2 = function () {
  return this.t1k_1;
};
protoOf(JsonTreeDecoder).hv = function (descriptor) {
  $l$loop: while (this.v1k_1 < descriptor.at()) {
    var _unary__edvuaz = this.v1k_1;
    this.v1k_1 = _unary__edvuaz + 1 | 0;
    var name = this.q18(descriptor, _unary__edvuaz);
    var index = this.v1k_1 - 1 | 0;
    this.w1k_1 = false;
    var tmp;
    // Inline function 'kotlin.collections.contains' call
    // Inline function 'kotlin.collections.containsKey' call
    var this_0 = this.d2();
    if ((isInterface(this_0, KtMap) ? this_0 : THROW_CCE()).k3(name)) {
      tmp = true;
    } else {
      tmp = setForceNull(this, descriptor, index);
    }
    if (tmp) {
      if (!this.x1j_1.i1d_1)
        return index;
      var tmp0 = this.s1d();
      var tmp$ret$3;
      $l$block_2: {
        // Inline function 'kotlinx.serialization.json.internal.tryCoerceValue' call
        var isOptional = descriptor.gt(index);
        var elementDescriptor = descriptor.ft(index);
        var tmp_0;
        if (isOptional && !elementDescriptor.rs()) {
          var tmp_1 = this.x1k(name);
          tmp_0 = tmp_1 instanceof JsonNull;
        } else {
          tmp_0 = false;
        }
        if (tmp_0) {
          tmp$ret$3 = true;
          break $l$block_2;
        }
        if (equals(elementDescriptor.ys(), ENUM_getInstance())) {
          var tmp_2;
          if (elementDescriptor.rs()) {
            var tmp_3 = this.x1k(name);
            tmp_2 = tmp_3 instanceof JsonNull;
          } else {
            tmp_2 = false;
          }
          if (tmp_2) {
            tmp$ret$3 = false;
            break $l$block_2;
          }
          var tmp_4 = this.x1k(name);
          var tmp0_safe_receiver = tmp_4 instanceof JsonPrimitive ? tmp_4 : null;
          var tmp0_elvis_lhs = tmp0_safe_receiver == null ? null : get_contentOrNull(tmp0_safe_receiver);
          var tmp_5;
          if (tmp0_elvis_lhs == null) {
            tmp$ret$3 = false;
            break $l$block_2;
          } else {
            tmp_5 = tmp0_elvis_lhs;
          }
          var enumValue = tmp_5;
          var enumIndex = getJsonNameIndex(elementDescriptor, tmp0, enumValue);
          var coerceToNull = !tmp0.o1b_1.g1d_1 && elementDescriptor.rs();
          if (enumIndex === -3 && (isOptional || coerceToNull)) {
            if (setForceNull(this, descriptor, index))
              return index;
            tmp$ret$3 = true;
            break $l$block_2;
          }
        }
        tmp$ret$3 = false;
      }
      if (tmp$ret$3)
        continue $l$loop;
      return index;
    }
  }
  return -1;
};
protoOf(JsonTreeDecoder).cu = function () {
  return !this.w1k_1 && protoOf(AbstractJsonTreeDecoder).cu.call(this);
};
protoOf(JsonTreeDecoder).r18 = function (descriptor, index) {
  var strategy = namingStrategy(descriptor, this.s1d());
  var baseName = descriptor.ct(index);
  if (strategy == null) {
    if (!this.x1j_1.m1d_1)
      return baseName;
    if (this.d2().i3().a3(baseName))
      return baseName;
  }
  var deserializationNamesMap_0 = deserializationNamesMap(this.s1d(), descriptor);
  // Inline function 'kotlin.collections.find' call
  var tmp0 = this.d2().i3();
  var tmp$ret$1;
  $l$block: {
    // Inline function 'kotlin.collections.firstOrNull' call
    var _iterator__ex2g4s = tmp0.v();
    while (_iterator__ex2g4s.f()) {
      var element = _iterator__ex2g4s.e();
      if (deserializationNamesMap_0.m3(element) === index) {
        tmp$ret$1 = element;
        break $l$block;
      }
    }
    tmp$ret$1 = null;
  }
  var tmp0_safe_receiver = tmp$ret$1;
  if (tmp0_safe_receiver == null)
    null;
  else {
    // Inline function 'kotlin.let' call
    return tmp0_safe_receiver;
  }
  var fallbackName = strategy == null ? null : strategy.n1g(descriptor, index, baseName);
  return fallbackName == null ? baseName : fallbackName;
};
protoOf(JsonTreeDecoder).a1k = function (tag) {
  return getValue(this.d2(), tag);
};
protoOf(JsonTreeDecoder).x1k = function (tag) {
  return this.d2().if(tag);
};
protoOf(JsonTreeDecoder).ru = function (descriptor) {
  if (descriptor === this.u1k_1) {
    var tmp = this.s1d();
    var tmp2 = this.z1j();
    // Inline function 'kotlinx.serialization.json.internal.AbstractJsonTreeDecoder.cast' call
    // Inline function 'kotlinx.serialization.json.internal.cast' call
    var serialName = this.u1k_1.js();
    if (!(tmp2 instanceof JsonObject)) {
      var tmp_0 = getKClass(JsonObject).q();
      var tmp_1 = getKClassFromExpression(tmp2).q();
      var tmp$ret$0 = this.x18();
      throw JsonDecodingException_0(-1, 'Expected ' + tmp_0 + ', but had ' + tmp_1 + ' as the serialized body of ' + serialName + ' at element: ' + tmp$ret$0, toString(tmp2));
    }
    return new JsonTreeDecoder(tmp, tmp2, this.w1j_1, this.u1k_1);
  }
  return protoOf(AbstractJsonTreeDecoder).ru.call(this, descriptor);
};
protoOf(JsonTreeDecoder).su = function (descriptor) {
  var tmp;
  if (ignoreUnknownKeys(descriptor, this.s1d())) {
    tmp = true;
  } else {
    var tmp_0 = descriptor.ys();
    tmp = tmp_0 instanceof PolymorphicKind;
  }
  if (tmp)
    return Unit_instance;
  var strategy = namingStrategy(descriptor, this.s1d());
  var tmp_1;
  if (strategy == null && !this.x1j_1.m1d_1) {
    tmp_1 = jsonCachedSerialNames(descriptor);
  } else if (!(strategy == null)) {
    tmp_1 = deserializationNamesMap(this.s1d(), descriptor).i3();
  } else {
    var tmp_2 = jsonCachedSerialNames(descriptor);
    var tmp0_safe_receiver = get_schemaCache(this.s1d()).y1i(descriptor, get_JsonDeserializationNamesKey());
    // Inline function 'kotlin.collections.orEmpty' call
    var tmp0_elvis_lhs = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.i3();
    var tmp$ret$0 = tmp0_elvis_lhs == null ? emptySet() : tmp0_elvis_lhs;
    tmp_1 = plus_0(tmp_2, tmp$ret$0);
  }
  var names = tmp_1;
  var _iterator__ex2g4s = this.d2().i3().v();
  while (_iterator__ex2g4s.f()) {
    var key = _iterator__ex2g4s.e();
    if (!names.a3(key) && !(key === this.w1j_1)) {
      throw JsonDecodingException_1(-1, "Encountered an unknown key '" + key + "' at element: " + this.x18() + '\n' + "Use 'ignoreUnknownKeys = true' in 'Json {}' builder or '@JsonIgnoreUnknownKeys' annotation to ignore unknown keys.\n" + ('JSON input: ' + toString(minify(this.d2().toString()))));
    }
  }
};
function JsonTreeListDecoder(json, value) {
  AbstractJsonTreeDecoder.call(this, json, value);
  this.e1l_1 = value;
  this.f1l_1 = this.e1l_1.u1();
  this.g1l_1 = -1;
}
protoOf(JsonTreeListDecoder).d2 = function () {
  return this.e1l_1;
};
protoOf(JsonTreeListDecoder).r18 = function (descriptor, index) {
  return index.toString();
};
protoOf(JsonTreeListDecoder).a1k = function (tag) {
  return this.e1l_1.v1(toInt(tag));
};
protoOf(JsonTreeListDecoder).hv = function (descriptor) {
  while (this.g1l_1 < (this.f1l_1 - 1 | 0)) {
    this.g1l_1 = this.g1l_1 + 1 | 0;
    return this.g1l_1;
  }
  return -1;
};
function JsonPrimitiveDecoder(json, value, polymorphicDiscriminator) {
  polymorphicDiscriminator = polymorphicDiscriminator === VOID ? null : polymorphicDiscriminator;
  AbstractJsonTreeDecoder.call(this, json, value, polymorphicDiscriminator);
  this.n1l_1 = value;
  this.l19('primitive');
}
protoOf(JsonPrimitiveDecoder).d2 = function () {
  return this.n1l_1;
};
protoOf(JsonPrimitiveDecoder).hv = function (descriptor) {
  return 0;
};
protoOf(JsonPrimitiveDecoder).a1k = function (tag) {
  // Inline function 'kotlin.require' call
  if (!(tag === 'primitive')) {
    var message = "This input can only handle primitives with 'primitive' tag";
    throw IllegalArgumentException_init_$Create$(toString(message));
  }
  return this.n1l_1;
};
function JsonTreeMapDecoder(json, value) {
  JsonTreeDecoder.call(this, json, value);
  this.y1l_1 = value;
  this.z1l_1 = toList(this.y1l_1.i3());
  this.a1m_1 = imul(this.z1l_1.u1(), 2);
  this.b1m_1 = -1;
}
protoOf(JsonTreeMapDecoder).d2 = function () {
  return this.y1l_1;
};
protoOf(JsonTreeMapDecoder).r18 = function (descriptor, index) {
  var i = index / 2 | 0;
  return this.z1l_1.v1(i);
};
protoOf(JsonTreeMapDecoder).hv = function (descriptor) {
  while (this.b1m_1 < (this.a1m_1 - 1 | 0)) {
    this.b1m_1 = this.b1m_1 + 1 | 0;
    return this.b1m_1;
  }
  return -1;
};
protoOf(JsonTreeMapDecoder).a1k = function (tag) {
  return (this.b1m_1 % 2 | 0) === 0 ? JsonPrimitive_0(tag) : getValue(this.y1l_1, tag);
};
protoOf(JsonTreeMapDecoder).su = function (descriptor) {
};
function readPolymorphicJson(_this__u8e3s4, discriminator, element, deserializer) {
  return (new JsonTreeDecoder(_this__u8e3s4, element, discriminator, deserializer.ir())).qu(deserializer);
}
var WriteMode_OBJ_instance;
var WriteMode_LIST_instance;
var WriteMode_MAP_instance;
var WriteMode_POLY_OBJ_instance;
function values() {
  return [WriteMode_OBJ_getInstance(), WriteMode_LIST_getInstance(), WriteMode_MAP_getInstance(), WriteMode_POLY_OBJ_getInstance()];
}
function get_entries() {
  if ($ENTRIES == null)
    $ENTRIES = enumEntries(values());
  return $ENTRIES;
}
var WriteMode_entriesInitialized;
function WriteMode_initEntries() {
  if (WriteMode_entriesInitialized)
    return Unit_instance;
  WriteMode_entriesInitialized = true;
  WriteMode_OBJ_instance = new WriteMode('OBJ', 0, _Char___init__impl__6a9atx(123), _Char___init__impl__6a9atx(125));
  WriteMode_LIST_instance = new WriteMode('LIST', 1, _Char___init__impl__6a9atx(91), _Char___init__impl__6a9atx(93));
  WriteMode_MAP_instance = new WriteMode('MAP', 2, _Char___init__impl__6a9atx(123), _Char___init__impl__6a9atx(125));
  WriteMode_POLY_OBJ_instance = new WriteMode('POLY_OBJ', 3, _Char___init__impl__6a9atx(91), _Char___init__impl__6a9atx(93));
}
var $ENTRIES;
function WriteMode(name, ordinal, begin, end) {
  Enum.call(this, name, ordinal);
  this.l1j_1 = begin;
  this.m1j_1 = end;
}
function switchMode(_this__u8e3s4, desc) {
  var tmp0_subject = desc.ys();
  var tmp;
  if (tmp0_subject instanceof PolymorphicKind) {
    tmp = WriteMode_POLY_OBJ_getInstance();
  } else {
    if (equals(tmp0_subject, LIST_getInstance())) {
      tmp = WriteMode_LIST_getInstance();
    } else {
      if (equals(tmp0_subject, MAP_getInstance())) {
        // Inline function 'kotlinx.serialization.json.internal.selectMapMode' call
        var keyDescriptor = carrierDescriptor(desc.ft(0), _this__u8e3s4.fv());
        var keyKind = keyDescriptor.ys();
        var tmp_0;
        var tmp_1;
        if (keyKind instanceof PrimitiveKind) {
          tmp_1 = true;
        } else {
          tmp_1 = equals(keyKind, ENUM_getInstance());
        }
        if (tmp_1) {
          tmp_0 = WriteMode_MAP_getInstance();
        } else {
          if (_this__u8e3s4.o1b_1.e1d_1) {
            tmp_0 = WriteMode_LIST_getInstance();
          } else {
            throw InvalidKeyKindException(keyDescriptor);
          }
        }
        tmp = tmp_0;
      } else {
        tmp = WriteMode_OBJ_getInstance();
      }
    }
  }
  return tmp;
}
function carrierDescriptor(_this__u8e3s4, module_0) {
  var tmp;
  if (equals(_this__u8e3s4.ys(), CONTEXTUAL_getInstance())) {
    var tmp0_safe_receiver = getContextualDescriptor(module_0, _this__u8e3s4);
    var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : carrierDescriptor(tmp0_safe_receiver, module_0);
    tmp = tmp1_elvis_lhs == null ? _this__u8e3s4 : tmp1_elvis_lhs;
  } else if (_this__u8e3s4.zs()) {
    tmp = carrierDescriptor(_this__u8e3s4.ft(0), module_0);
  } else {
    tmp = _this__u8e3s4;
  }
  return tmp;
}
function WriteMode_OBJ_getInstance() {
  WriteMode_initEntries();
  return WriteMode_OBJ_instance;
}
function WriteMode_LIST_getInstance() {
  WriteMode_initEntries();
  return WriteMode_LIST_instance;
}
function WriteMode_MAP_getInstance() {
  WriteMode_initEntries();
  return WriteMode_MAP_instance;
}
function WriteMode_POLY_OBJ_getInstance() {
  WriteMode_initEntries();
  return WriteMode_POLY_OBJ_instance;
}
function appendEscape($this, lastPosition, current) {
  $this.c1m(lastPosition, current);
  return appendEsc($this, current + 1 | 0);
}
function decodedString($this, lastPosition, currentPosition) {
  $this.c1m(lastPosition, currentPosition);
  var result = $this.g1c_1.toString();
  $this.g1c_1.ce(0);
  return result;
}
function takePeeked($this) {
  // Inline function 'kotlin.also' call
  var this_0 = ensureNotNull($this.f1c_1);
  $this.f1c_1 = null;
  return this_0;
}
function wasUnquotedString($this) {
  return !(charSequenceGet($this.d1m(), $this.d1c_1 - 1 | 0) === _Char___init__impl__6a9atx(34));
}
function appendEsc($this, startPosition) {
  var currentPosition = startPosition;
  currentPosition = $this.e1m(currentPosition);
  if (currentPosition === -1) {
    $this.j1g('Expected escape sequence to continue, got EOF');
  }
  var tmp = $this.d1m();
  var _unary__edvuaz = currentPosition;
  currentPosition = _unary__edvuaz + 1 | 0;
  var currentChar = charSequenceGet(tmp, _unary__edvuaz);
  if (currentChar === _Char___init__impl__6a9atx(117)) {
    return appendHex($this, $this.d1m(), currentPosition);
  }
  // Inline function 'kotlin.code' call
  var tmp$ret$0 = Char__toInt_impl_vasixd(currentChar);
  var c = escapeToChar(tmp$ret$0);
  if (c === _Char___init__impl__6a9atx(0)) {
    $this.j1g("Invalid escaped char '" + toString_1(currentChar) + "'");
  }
  $this.g1c_1.u(c);
  return currentPosition;
}
function appendHex($this, source, startPos) {
  if ((startPos + 4 | 0) >= charSequenceLength(source)) {
    $this.d1c_1 = startPos;
    $this.f1m();
    if (($this.d1c_1 + 4 | 0) >= charSequenceLength(source)) {
      $this.j1g('Unexpected EOF during unicode escape');
    }
    return appendHex($this, source, $this.d1c_1);
  }
  $this.g1c_1.u(numberToChar((((fromHexChar($this, source, startPos) << 12) + (fromHexChar($this, source, startPos + 1 | 0) << 8) | 0) + (fromHexChar($this, source, startPos + 2 | 0) << 4) | 0) + fromHexChar($this, source, startPos + 3 | 0) | 0));
  return startPos + 4 | 0;
}
function fromHexChar($this, source, currentPosition) {
  var character = charSequenceGet(source, currentPosition);
  var tmp;
  if (_Char___init__impl__6a9atx(48) <= character ? character <= _Char___init__impl__6a9atx(57) : false) {
    // Inline function 'kotlin.code' call
    var tmp_0 = Char__toInt_impl_vasixd(character);
    // Inline function 'kotlin.code' call
    var this_0 = _Char___init__impl__6a9atx(48);
    tmp = tmp_0 - Char__toInt_impl_vasixd(this_0) | 0;
  } else if (_Char___init__impl__6a9atx(97) <= character ? character <= _Char___init__impl__6a9atx(102) : false) {
    // Inline function 'kotlin.code' call
    var tmp_1 = Char__toInt_impl_vasixd(character);
    // Inline function 'kotlin.code' call
    var this_1 = _Char___init__impl__6a9atx(97);
    tmp = (tmp_1 - Char__toInt_impl_vasixd(this_1) | 0) + 10 | 0;
  } else if (_Char___init__impl__6a9atx(65) <= character ? character <= _Char___init__impl__6a9atx(70) : false) {
    // Inline function 'kotlin.code' call
    var tmp_2 = Char__toInt_impl_vasixd(character);
    // Inline function 'kotlin.code' call
    var this_2 = _Char___init__impl__6a9atx(65);
    tmp = (tmp_2 - Char__toInt_impl_vasixd(this_2) | 0) + 10 | 0;
  } else {
    $this.j1g("Invalid toHexChar char '" + toString_1(character) + "' in unicode escape");
  }
  return tmp;
}
function consumeBoolean2($this, start) {
  var current = $this.e1m(start);
  if (current >= charSequenceLength($this.d1m()) || current === -1) {
    $this.j1g('EOF');
  }
  var tmp = $this.d1m();
  var _unary__edvuaz = current;
  current = _unary__edvuaz + 1 | 0;
  // Inline function 'kotlin.code' call
  var this_0 = charSequenceGet(tmp, _unary__edvuaz);
  var tmp0_subject = Char__toInt_impl_vasixd(this_0) | 32;
  var tmp_0;
  // Inline function 'kotlin.code' call
  var this_1 = _Char___init__impl__6a9atx(116);
  if (tmp0_subject === Char__toInt_impl_vasixd(this_1)) {
    consumeBooleanLiteral($this, 'rue', current);
    tmp_0 = true;
  } else {
    // Inline function 'kotlin.code' call
    var this_2 = _Char___init__impl__6a9atx(102);
    if (tmp0_subject === Char__toInt_impl_vasixd(this_2)) {
      consumeBooleanLiteral($this, 'alse', current);
      tmp_0 = false;
    } else {
      $this.j1g("Expected valid boolean literal prefix, but had '" + $this.r1h() + "'");
    }
  }
  return tmp_0;
}
function consumeBooleanLiteral($this, literalSuffix, current) {
  if ((charSequenceLength($this.d1m()) - current | 0) < literalSuffix.length) {
    $this.j1g('Unexpected end of boolean literal');
  }
  var inductionVariable = 0;
  var last = charSequenceLength(literalSuffix) - 1 | 0;
  if (inductionVariable <= last)
    do {
      var i = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      var expected = charCodeAt(literalSuffix, i);
      var actual = charSequenceGet($this.d1m(), current + i | 0);
      // Inline function 'kotlin.code' call
      var tmp = Char__toInt_impl_vasixd(expected);
      // Inline function 'kotlin.code' call
      if (!(tmp === (Char__toInt_impl_vasixd(actual) | 32))) {
        $this.j1g("Expected valid boolean literal prefix, but had '" + $this.r1h() + "'");
      }
    }
     while (inductionVariable <= last);
  $this.d1c_1 = current + literalSuffix.length | 0;
}
function consumeNumericLiteral$calculateExponent(exponentAccumulator, isExponentPositive) {
  var tmp;
  switch (isExponentPositive) {
    case false:
      // Inline function 'kotlin.math.pow' call

      var x = -toNumber(exponentAccumulator);
      tmp = Math.pow(10.0, x);
      break;
    case true:
      // Inline function 'kotlin.math.pow' call

      var x_0 = toNumber(exponentAccumulator);
      tmp = Math.pow(10.0, x_0);
      break;
    default:
      noWhenBranchMatchedException();
      break;
  }
  return tmp;
}
function AbstractJsonLexer() {
  this.d1c_1 = 0;
  this.e1c_1 = new JsonPath();
  this.f1c_1 = null;
  this.g1c_1 = StringBuilder_init_$Create$();
}
protoOf(AbstractJsonLexer).f1m = function () {
};
protoOf(AbstractJsonLexer).b1j = function () {
  var current = this.g1m();
  var source = this.d1m();
  if (current >= charSequenceLength(source) || current === -1)
    return false;
  if (charSequenceGet(source, current) === _Char___init__impl__6a9atx(44)) {
    this.d1c_1 = this.d1c_1 + 1 | 0;
    return true;
  }
  return false;
};
protoOf(AbstractJsonLexer).h1m = function (c) {
  return c === _Char___init__impl__6a9atx(125) || c === _Char___init__impl__6a9atx(93) || (c === _Char___init__impl__6a9atx(58) || c === _Char___init__impl__6a9atx(44)) ? false : true;
};
protoOf(AbstractJsonLexer).h1c = function () {
  var nextToken = this.t1h();
  if (!(nextToken === 10)) {
    this.j1g('Expected EOF after parsing, but had ' + toString_1(charSequenceGet(this.d1m(), this.d1c_1 - 1 | 0)) + ' instead');
  }
};
protoOf(AbstractJsonLexer).n1h = function (expected) {
  var token = this.t1h();
  if (!(token === expected)) {
    // Inline function 'kotlinx.serialization.json.internal.AbstractJsonLexer.fail' call
    var expected_0 = tokenDescription(expected);
    var position = true ? this.d1c_1 - 1 | 0 : this.d1c_1;
    var s = this.d1c_1 === charSequenceLength(this.d1m()) || position < 0 ? 'EOF' : toString_1(charSequenceGet(this.d1m(), position));
    var tmp$ret$0 = 'Expected ' + expected_0 + ", but had '" + s + "' instead";
    this.j1g(tmp$ret$0, position);
  }
  return token;
};
protoOf(AbstractJsonLexer).i1m = function (expected) {
  if (this.d1c_1 > 0 && expected === _Char___init__impl__6a9atx(34)) {
    var tmp$ret$1;
    $l$block: {
      // Inline function 'kotlinx.serialization.json.internal.AbstractJsonLexer.withPositionRollback' call
      var snapshot = this.d1c_1;
      try {
        this.d1c_1 = this.d1c_1 - 1 | 0;
        tmp$ret$1 = this.r1h();
        break $l$block;
      }finally {
        this.d1c_1 = snapshot;
      }
    }
    var inputLiteral = tmp$ret$1;
    if (inputLiteral === 'null') {
      this.i1g("Expected string literal but 'null' literal was found", this.d1c_1 - 1 | 0, "Use 'coerceInputValues = true' in 'Json {}' builder to coerce nulls if property has a default value.");
    }
  }
  // Inline function 'kotlinx.serialization.json.internal.AbstractJsonLexer.fail' call
  var expectedToken = charToTokenClass(expected);
  var expected_0 = tokenDescription(expectedToken);
  var position = true ? this.d1c_1 - 1 | 0 : this.d1c_1;
  var s = this.d1c_1 === charSequenceLength(this.d1m()) || position < 0 ? 'EOF' : toString_1(charSequenceGet(this.d1m(), position));
  var tmp$ret$2 = 'Expected ' + expected_0 + ", but had '" + s + "' instead";
  this.j1g(tmp$ret$2, position);
};
protoOf(AbstractJsonLexer).o1h = function () {
  var source = this.d1m();
  var cpos = this.d1c_1;
  $l$loop_0: while (true) {
    cpos = this.e1m(cpos);
    if (cpos === -1)
      break $l$loop_0;
    var ch = charSequenceGet(source, cpos);
    if (ch === _Char___init__impl__6a9atx(32) || ch === _Char___init__impl__6a9atx(10) || ch === _Char___init__impl__6a9atx(13) || ch === _Char___init__impl__6a9atx(9)) {
      cpos = cpos + 1 | 0;
      continue $l$loop_0;
    }
    this.d1c_1 = cpos;
    return charToTokenClass(ch);
  }
  this.d1c_1 = cpos;
  return 10;
};
protoOf(AbstractJsonLexer).c1j = function (doConsume) {
  var current = this.g1m();
  current = this.e1m(current);
  var len = charSequenceLength(this.d1m()) - current | 0;
  if (len < 4 || current === -1)
    return false;
  var inductionVariable = 0;
  if (inductionVariable <= 3)
    do {
      var i = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      if (!(charCodeAt('null', i) === charSequenceGet(this.d1m(), current + i | 0)))
        return false;
    }
     while (inductionVariable <= 3);
  if (len > 4 && charToTokenClass(charSequenceGet(this.d1m(), current + 4 | 0)) === 0)
    return false;
  if (doConsume) {
    this.d1c_1 = current + 4 | 0;
  }
  return true;
};
protoOf(AbstractJsonLexer).n1j = function (doConsume, $super) {
  doConsume = doConsume === VOID ? true : doConsume;
  return $super === VOID ? this.c1j(doConsume) : $super.c1j.call(this, doConsume);
};
protoOf(AbstractJsonLexer).d1j = function (isLenient) {
  var token = this.o1h();
  var tmp;
  if (isLenient) {
    if (!(token === 1) && !(token === 0))
      return null;
    tmp = this.r1h();
  } else {
    if (!(token === 1))
      return null;
    tmp = this.q1h();
  }
  var string = tmp;
  this.f1c_1 = string;
  return string;
};
protoOf(AbstractJsonLexer).j1m = function () {
  this.f1c_1 = null;
};
protoOf(AbstractJsonLexer).de = function (startPos, endPos) {
  // Inline function 'kotlin.text.substring' call
  var this_0 = this.d1m();
  return toString(charSequenceSubSequence(this_0, startPos, endPos));
};
protoOf(AbstractJsonLexer).q1h = function () {
  if (!(this.f1c_1 == null)) {
    return takePeeked(this);
  }
  return this.g1j();
};
protoOf(AbstractJsonLexer).consumeString2 = function (source, startPosition, current) {
  var currentPosition = current;
  var lastPosition = startPosition;
  var char = charSequenceGet(source, currentPosition);
  var usedAppend = false;
  while (!(char === _Char___init__impl__6a9atx(34))) {
    if (char === _Char___init__impl__6a9atx(92)) {
      usedAppend = true;
      currentPosition = this.e1m(appendEscape(this, lastPosition, currentPosition));
      if (currentPosition === -1) {
        this.j1g('Unexpected EOF', currentPosition);
      }
      lastPosition = currentPosition;
    } else {
      currentPosition = currentPosition + 1 | 0;
      if (currentPosition >= charSequenceLength(source)) {
        usedAppend = true;
        this.c1m(lastPosition, currentPosition);
        currentPosition = this.e1m(currentPosition);
        if (currentPosition === -1) {
          this.j1g('Unexpected EOF', currentPosition);
        }
        lastPosition = currentPosition;
      }
    }
    char = charSequenceGet(source, currentPosition);
  }
  var tmp;
  if (!usedAppend) {
    tmp = this.de(lastPosition, currentPosition);
  } else {
    tmp = decodedString(this, lastPosition, currentPosition);
  }
  var string = tmp;
  this.d1c_1 = currentPosition + 1 | 0;
  return string;
};
protoOf(AbstractJsonLexer).h1j = function () {
  var result = this.r1h();
  if (result === 'null' && wasUnquotedString(this)) {
    this.j1g("Unexpected 'null' value instead of string literal");
  }
  return result;
};
protoOf(AbstractJsonLexer).r1h = function () {
  if (!(this.f1c_1 == null)) {
    return takePeeked(this);
  }
  var current = this.g1m();
  if (current >= charSequenceLength(this.d1m()) || current === -1) {
    this.j1g('EOF', current);
  }
  var token = charToTokenClass(charSequenceGet(this.d1m(), current));
  if (token === 1) {
    return this.q1h();
  }
  if (!(token === 0)) {
    this.j1g('Expected beginning of the string, but got ' + toString_1(charSequenceGet(this.d1m(), current)));
  }
  var usedAppend = false;
  while (charToTokenClass(charSequenceGet(this.d1m(), current)) === 0) {
    current = current + 1 | 0;
    if (current >= charSequenceLength(this.d1m())) {
      usedAppend = true;
      this.c1m(this.d1c_1, current);
      var eof = this.e1m(current);
      if (eof === -1) {
        this.d1c_1 = current;
        return decodedString(this, 0, 0);
      } else {
        current = eof;
      }
    }
  }
  var tmp;
  if (!usedAppend) {
    tmp = this.de(this.d1c_1, current);
  } else {
    tmp = decodedString(this, this.d1c_1, current);
  }
  var result = tmp;
  this.d1c_1 = current;
  return result;
};
protoOf(AbstractJsonLexer).c1m = function (fromIndex, toIndex) {
  this.g1c_1.xd(this.d1m(), fromIndex, toIndex);
};
protoOf(AbstractJsonLexer).f1j = function (allowLenientStrings) {
  // Inline function 'kotlin.collections.mutableListOf' call
  var tokenStack = ArrayList_init_$Create$();
  var lastToken = this.o1h();
  if (!(lastToken === 8) && !(lastToken === 6)) {
    this.r1h();
    return Unit_instance;
  }
  $l$loop: while (true) {
    lastToken = this.o1h();
    if (lastToken === 1) {
      if (allowLenientStrings)
        this.r1h();
      else
        this.g1j();
      continue $l$loop;
    }
    var tmp0_subject = lastToken;
    if (tmp0_subject === 8 || tmp0_subject === 6) {
      tokenStack.e1(lastToken);
    } else if (tmp0_subject === 9) {
      if (!(last(tokenStack) === 8))
        throw JsonDecodingException_0(this.d1c_1, 'found ] instead of } at path: ' + this.e1c_1.toString(), this.d1m());
      removeLast(tokenStack);
    } else if (tmp0_subject === 7) {
      if (!(last(tokenStack) === 6))
        throw JsonDecodingException_0(this.d1c_1, 'found } instead of ] at path: ' + this.e1c_1.toString(), this.d1m());
      removeLast(tokenStack);
    } else if (tmp0_subject === 10) {
      this.j1g('Unexpected end of input due to malformed JSON during ignoring unknown keys');
    }
    this.t1h();
    if (tokenStack.u1() === 0)
      return Unit_instance;
  }
};
protoOf(AbstractJsonLexer).toString = function () {
  return "JsonReader(source='" + toString(this.d1m()) + "', currentPosition=" + this.d1c_1 + ')';
};
protoOf(AbstractJsonLexer).e1j = function (key) {
  var processed = this.de(0, this.d1c_1);
  var lastIndexOf_0 = lastIndexOf(processed, key);
  throw new JsonDecodingException("Encountered an unknown key '" + key + "' at offset " + lastIndexOf_0 + ' at path: ' + this.e1c_1.w1g() + "\nUse 'ignoreUnknownKeys = true' in 'Json {}' builder or '@JsonIgnoreUnknownKeys' annotation to ignore unknown keys.\n" + ('JSON input: ' + toString(minify(this.d1m(), lastIndexOf_0))));
};
protoOf(AbstractJsonLexer).i1g = function (message, position, hint) {
  var tmp;
  // Inline function 'kotlin.text.isEmpty' call
  if (charSequenceLength(hint) === 0) {
    tmp = '';
  } else {
    tmp = '\n' + hint;
  }
  var hintMessage = tmp;
  throw JsonDecodingException_0(position, message + ' at path: ' + this.e1c_1.w1g() + hintMessage, this.d1m());
};
protoOf(AbstractJsonLexer).j1g = function (message, position, hint, $super) {
  position = position === VOID ? this.d1c_1 : position;
  hint = hint === VOID ? '' : hint;
  return $super === VOID ? this.i1g(message, position, hint) : $super.i1g.call(this, message, position, hint);
};
protoOf(AbstractJsonLexer).p1j = function () {
  var current = this.g1m();
  current = this.e1m(current);
  if (current >= charSequenceLength(this.d1m()) || current === -1) {
    this.j1g('EOF');
  }
  var tmp;
  if (charSequenceGet(this.d1m(), current) === _Char___init__impl__6a9atx(34)) {
    current = current + 1 | 0;
    if (current === charSequenceLength(this.d1m())) {
      this.j1g('EOF');
    }
    tmp = true;
  } else {
    tmp = false;
  }
  var hasQuotation = tmp;
  var accumulator = new Long(0, 0);
  var exponentAccumulator = new Long(0, 0);
  var isNegative = false;
  var isExponentPositive = false;
  var hasExponent = false;
  var start = current;
  $l$loop_4: while (!(current === charSequenceLength(this.d1m()))) {
    var ch = charSequenceGet(this.d1m(), current);
    if ((ch === _Char___init__impl__6a9atx(101) || ch === _Char___init__impl__6a9atx(69)) && !hasExponent) {
      if (current === start) {
        this.j1g('Unexpected symbol ' + toString_1(ch) + ' in numeric literal');
      }
      isExponentPositive = true;
      hasExponent = true;
      current = current + 1 | 0;
      continue $l$loop_4;
    }
    if (ch === _Char___init__impl__6a9atx(45) && hasExponent) {
      if (current === start) {
        this.j1g("Unexpected symbol '-' in numeric literal");
      }
      isExponentPositive = false;
      current = current + 1 | 0;
      continue $l$loop_4;
    }
    if (ch === _Char___init__impl__6a9atx(43) && hasExponent) {
      if (current === start) {
        this.j1g("Unexpected symbol '+' in numeric literal");
      }
      isExponentPositive = true;
      current = current + 1 | 0;
      continue $l$loop_4;
    }
    if (ch === _Char___init__impl__6a9atx(45)) {
      if (!(current === start)) {
        this.j1g("Unexpected symbol '-' in numeric literal");
      }
      isNegative = true;
      current = current + 1 | 0;
      continue $l$loop_4;
    }
    var token = charToTokenClass(ch);
    if (!(token === 0))
      break $l$loop_4;
    current = current + 1 | 0;
    var digit = Char__minus_impl_a2frrh(ch, _Char___init__impl__6a9atx(48));
    if (!(0 <= digit ? digit <= 9 : false)) {
      this.j1g("Unexpected symbol '" + toString_1(ch) + "' in numeric literal");
    }
    if (hasExponent) {
      // Inline function 'kotlin.Long.times' call
      var this_0 = exponentAccumulator;
      // Inline function 'kotlin.Long.plus' call
      var this_1 = multiply(this_0, fromInt(10));
      exponentAccumulator = add(this_1, fromInt(digit));
      continue $l$loop_4;
    }
    // Inline function 'kotlin.Long.times' call
    var this_2 = accumulator;
    // Inline function 'kotlin.Long.minus' call
    var this_3 = multiply(this_2, fromInt(10));
    accumulator = subtract(this_3, fromInt(digit));
    if (compare(accumulator, new Long(0, 0)) > 0) {
      this.j1g('Numeric value overflow');
    }
  }
  var hasChars = !(current === start);
  if (start === current || (isNegative && start === (current - 1 | 0))) {
    this.j1g('Expected numeric literal');
  }
  if (hasQuotation) {
    if (!hasChars) {
      this.j1g('EOF');
    }
    if (!(charSequenceGet(this.d1m(), current) === _Char___init__impl__6a9atx(34))) {
      this.j1g('Expected closing quotation mark');
    }
    current = current + 1 | 0;
  }
  this.d1c_1 = current;
  if (hasExponent) {
    var doubleAccumulator = toNumber(accumulator) * consumeNumericLiteral$calculateExponent(exponentAccumulator, isExponentPositive);
    if (doubleAccumulator > toNumber(new Long(-1, 2147483647)) || doubleAccumulator < toNumber(new Long(0, -2147483648))) {
      this.j1g('Numeric value overflow');
    }
    // Inline function 'kotlin.math.floor' call
    if (!(Math.floor(doubleAccumulator) === doubleAccumulator)) {
      this.j1g("Can't convert " + doubleAccumulator + ' to Long');
    }
    accumulator = numberToLong(doubleAccumulator);
  }
  var tmp_0;
  if (isNegative) {
    tmp_0 = accumulator;
  } else if (!equalsLong(accumulator, new Long(0, -2147483648))) {
    tmp_0 = negate(accumulator);
  } else {
    this.j1g('Numeric value overflow');
  }
  return tmp_0;
};
protoOf(AbstractJsonLexer).h1e = function () {
  var result = this.p1j();
  var next = this.t1h();
  if (!(next === 10)) {
    // Inline function 'kotlinx.serialization.json.internal.AbstractJsonLexer.fail' call
    var expected = tokenDescription(10);
    var position = true ? this.d1c_1 - 1 | 0 : this.d1c_1;
    var s = this.d1c_1 === charSequenceLength(this.d1m()) || position < 0 ? 'EOF' : toString_1(charSequenceGet(this.d1m(), position));
    var tmp$ret$0 = "Expected input to contain a single valid number, but got '" + s + "' after it";
    this.j1g(tmp$ret$0, position);
  }
  return result;
};
protoOf(AbstractJsonLexer).o1j = function () {
  var current = this.g1m();
  if (current === charSequenceLength(this.d1m())) {
    this.j1g('EOF');
  }
  var tmp;
  if (charSequenceGet(this.d1m(), current) === _Char___init__impl__6a9atx(34)) {
    current = current + 1 | 0;
    tmp = true;
  } else {
    tmp = false;
  }
  var hasQuotation = tmp;
  var result = consumeBoolean2(this, current);
  if (hasQuotation) {
    if (this.d1c_1 === charSequenceLength(this.d1m())) {
      this.j1g('EOF');
    }
    if (!(charSequenceGet(this.d1m(), this.d1c_1) === _Char___init__impl__6a9atx(34))) {
      this.j1g('Expected closing quotation mark');
    }
    this.d1c_1 = this.d1c_1 + 1 | 0;
  }
  return result;
};
function charToTokenClass(c) {
  var tmp;
  // Inline function 'kotlin.code' call
  if (Char__toInt_impl_vasixd(c) < 126) {
    var tmp_0 = CharMappings_getInstance().l1m_1;
    // Inline function 'kotlin.code' call
    tmp = tmp_0[Char__toInt_impl_vasixd(c)];
  } else {
    tmp = 0;
  }
  return tmp;
}
function tokenDescription(token) {
  return token === 1 ? "quotation mark '\"'" : token === 2 ? "string escape sequence '\\'" : token === 4 ? "comma ','" : token === 5 ? "colon ':'" : token === 6 ? "start of the object '{'" : token === 7 ? "end of the object '}'" : token === 8 ? "start of the array '['" : token === 9 ? "end of the array ']'" : token === 10 ? 'end of the input' : token === 127 ? 'invalid token' : 'valid token';
}
function escapeToChar(c) {
  return c < 117 ? CharMappings_getInstance().k1m_1[c] : _Char___init__impl__6a9atx(0);
}
function initEscape($this) {
  var inductionVariable = 0;
  if (inductionVariable <= 31)
    do {
      var i = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      initC2ESC($this, i, _Char___init__impl__6a9atx(117));
    }
     while (inductionVariable <= 31);
  initC2ESC($this, 8, _Char___init__impl__6a9atx(98));
  initC2ESC($this, 9, _Char___init__impl__6a9atx(116));
  initC2ESC($this, 10, _Char___init__impl__6a9atx(110));
  initC2ESC($this, 12, _Char___init__impl__6a9atx(102));
  initC2ESC($this, 13, _Char___init__impl__6a9atx(114));
  initC2ESC_0($this, _Char___init__impl__6a9atx(47), _Char___init__impl__6a9atx(47));
  initC2ESC_0($this, _Char___init__impl__6a9atx(34), _Char___init__impl__6a9atx(34));
  initC2ESC_0($this, _Char___init__impl__6a9atx(92), _Char___init__impl__6a9atx(92));
}
function initCharToToken($this) {
  var inductionVariable = 0;
  if (inductionVariable <= 32)
    do {
      var i = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      initC2TC($this, i, 127);
    }
     while (inductionVariable <= 32);
  initC2TC($this, 9, 3);
  initC2TC($this, 10, 3);
  initC2TC($this, 13, 3);
  initC2TC($this, 32, 3);
  initC2TC_0($this, _Char___init__impl__6a9atx(44), 4);
  initC2TC_0($this, _Char___init__impl__6a9atx(58), 5);
  initC2TC_0($this, _Char___init__impl__6a9atx(123), 6);
  initC2TC_0($this, _Char___init__impl__6a9atx(125), 7);
  initC2TC_0($this, _Char___init__impl__6a9atx(91), 8);
  initC2TC_0($this, _Char___init__impl__6a9atx(93), 9);
  initC2TC_0($this, _Char___init__impl__6a9atx(34), 1);
  initC2TC_0($this, _Char___init__impl__6a9atx(92), 2);
}
function initC2ESC($this, c, esc) {
  if (!(esc === _Char___init__impl__6a9atx(117))) {
    // Inline function 'kotlin.code' call
    var tmp$ret$0 = Char__toInt_impl_vasixd(esc);
    $this.k1m_1[tmp$ret$0] = numberToChar(c);
  }
}
function initC2ESC_0($this, c, esc) {
  // Inline function 'kotlin.code' call
  var tmp$ret$0 = Char__toInt_impl_vasixd(c);
  return initC2ESC($this, tmp$ret$0, esc);
}
function initC2TC($this, c, cl) {
  $this.l1m_1[c] = cl;
}
function initC2TC_0($this, c, cl) {
  // Inline function 'kotlin.code' call
  var tmp$ret$0 = Char__toInt_impl_vasixd(c);
  return initC2TC($this, tmp$ret$0, cl);
}
function CharMappings() {
  CharMappings_instance = this;
  this.k1m_1 = charArray(117);
  this.l1m_1 = new Int8Array(126);
  initEscape(this);
  initCharToToken(this);
}
var CharMappings_instance;
function CharMappings_getInstance() {
  if (CharMappings_instance == null)
    new CharMappings();
  return CharMappings_instance;
}
function StringJsonLexerWithComments(source) {
  StringJsonLexer.call(this, source);
}
protoOf(StringJsonLexerWithComments).t1h = function () {
  var source = this.d1m();
  var cpos = this.g1m();
  if (cpos >= source.length || cpos === -1)
    return 10;
  this.d1c_1 = cpos + 1 | 0;
  return charToTokenClass(charCodeAt(source, cpos));
};
protoOf(StringJsonLexerWithComments).p1h = function () {
  var current = this.g1m();
  if (current >= this.d1m().length || current === -1)
    return false;
  return this.h1m(charCodeAt(this.d1m(), current));
};
protoOf(StringJsonLexerWithComments).a1j = function (expected) {
  var source = this.d1m();
  var current = this.g1m();
  if (current >= source.length || current === -1) {
    this.d1c_1 = -1;
    this.i1m(expected);
  }
  var c = charCodeAt(source, current);
  this.d1c_1 = current + 1 | 0;
  if (c === expected)
    return Unit_instance;
  else {
    this.i1m(expected);
  }
};
protoOf(StringJsonLexerWithComments).o1h = function () {
  var source = this.d1m();
  var cpos = this.g1m();
  if (cpos >= source.length || cpos === -1)
    return 10;
  this.d1c_1 = cpos;
  return charToTokenClass(charCodeAt(source, cpos));
};
protoOf(StringJsonLexerWithComments).g1m = function () {
  var current = this.d1c_1;
  if (current === -1)
    return current;
  var source = this.d1m();
  $l$loop_1: while (current < source.length) {
    var c = charCodeAt(source, current);
    // Inline function 'kotlinx.serialization.json.internal.AbstractJsonLexer.isWs' call
    if (c === _Char___init__impl__6a9atx(32) || c === _Char___init__impl__6a9atx(10) || c === _Char___init__impl__6a9atx(13) || c === _Char___init__impl__6a9atx(9)) {
      current = current + 1 | 0;
      continue $l$loop_1;
    }
    if (c === _Char___init__impl__6a9atx(47) && (current + 1 | 0) < source.length) {
      var tmp0_subject = charCodeAt(source, current + 1 | 0);
      if (tmp0_subject === _Char___init__impl__6a9atx(47)) {
        current = indexOf_0(source, _Char___init__impl__6a9atx(10), current + 2 | 0);
        if (current === -1) {
          current = source.length;
        } else {
          current = current + 1 | 0;
        }
        continue $l$loop_1;
      } else if (tmp0_subject === _Char___init__impl__6a9atx(42)) {
        current = indexOf(source, '*/', current + 2 | 0);
        if (current === -1) {
          this.d1c_1 = source.length;
          this.j1g('Expected end of the block comment: "*/", but had EOF instead');
        } else {
          current = current + 2 | 0;
        }
        continue $l$loop_1;
      }
    }
    break $l$loop_1;
  }
  this.d1c_1 = current;
  return current;
};
function StringJsonLexer(source) {
  AbstractJsonLexer.call(this);
  this.v1m_1 = source;
}
protoOf(StringJsonLexer).d1m = function () {
  return this.v1m_1;
};
protoOf(StringJsonLexer).e1m = function (position) {
  return position < this.d1m().length ? position : -1;
};
protoOf(StringJsonLexer).t1h = function () {
  var source = this.d1m();
  var cpos = this.d1c_1;
  $l$loop: while (!(cpos === -1) && cpos < source.length) {
    var _unary__edvuaz = cpos;
    cpos = _unary__edvuaz + 1 | 0;
    var c = charCodeAt(source, _unary__edvuaz);
    // Inline function 'kotlinx.serialization.json.internal.AbstractJsonLexer.isWs' call
    if (c === _Char___init__impl__6a9atx(32) || c === _Char___init__impl__6a9atx(10) || c === _Char___init__impl__6a9atx(13) || c === _Char___init__impl__6a9atx(9))
      continue $l$loop;
    this.d1c_1 = cpos;
    return charToTokenClass(c);
  }
  this.d1c_1 = source.length;
  return 10;
};
protoOf(StringJsonLexer).p1h = function () {
  var current = this.d1c_1;
  if (current === -1)
    return false;
  var source = this.d1m();
  $l$loop: while (current < source.length) {
    var c = charCodeAt(source, current);
    // Inline function 'kotlinx.serialization.json.internal.AbstractJsonLexer.isWs' call
    if (c === _Char___init__impl__6a9atx(32) || c === _Char___init__impl__6a9atx(10) || c === _Char___init__impl__6a9atx(13) || c === _Char___init__impl__6a9atx(9)) {
      current = current + 1 | 0;
      continue $l$loop;
    }
    this.d1c_1 = current;
    return this.h1m(c);
  }
  this.d1c_1 = current;
  return false;
};
protoOf(StringJsonLexer).g1m = function () {
  var current = this.d1c_1;
  if (current === -1)
    return current;
  var source = this.d1m();
  $l$loop: while (current < source.length) {
    var c = charCodeAt(source, current);
    // Inline function 'kotlinx.serialization.json.internal.AbstractJsonLexer.isWs' call
    if (c === _Char___init__impl__6a9atx(32) || c === _Char___init__impl__6a9atx(10) || c === _Char___init__impl__6a9atx(13) || c === _Char___init__impl__6a9atx(9)) {
      current = current + 1 | 0;
    } else {
      break $l$loop;
    }
  }
  this.d1c_1 = current;
  return current;
};
protoOf(StringJsonLexer).a1j = function (expected) {
  if (this.d1c_1 === -1) {
    this.i1m(expected);
  }
  var source = this.d1m();
  var cpos = this.d1c_1;
  $l$loop: while (cpos < source.length) {
    var _unary__edvuaz = cpos;
    cpos = _unary__edvuaz + 1 | 0;
    var c = charCodeAt(source, _unary__edvuaz);
    // Inline function 'kotlinx.serialization.json.internal.AbstractJsonLexer.isWs' call
    if (c === _Char___init__impl__6a9atx(32) || c === _Char___init__impl__6a9atx(10) || c === _Char___init__impl__6a9atx(13) || c === _Char___init__impl__6a9atx(9))
      continue $l$loop;
    this.d1c_1 = cpos;
    if (c === expected)
      return Unit_instance;
    this.i1m(expected);
  }
  this.d1c_1 = -1;
  this.i1m(expected);
};
protoOf(StringJsonLexer).g1j = function () {
  this.a1j(_Char___init__impl__6a9atx(34));
  var current = this.d1c_1;
  var closingQuote = indexOf_0(this.d1m(), _Char___init__impl__6a9atx(34), current);
  if (closingQuote === -1) {
    this.r1h();
    // Inline function 'kotlinx.serialization.json.internal.AbstractJsonLexer.fail' call
    var expected = tokenDescription(1);
    var position = false ? this.d1c_1 - 1 | 0 : this.d1c_1;
    var s = this.d1c_1 === charSequenceLength(this.d1m()) || position < 0 ? 'EOF' : toString_1(charSequenceGet(this.d1m(), position));
    var tmp$ret$0 = 'Expected ' + expected + ", but had '" + s + "' instead";
    this.j1g(tmp$ret$0, position);
  }
  var inductionVariable = current;
  if (inductionVariable < closingQuote)
    do {
      var i = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      if (charCodeAt(this.d1m(), i) === _Char___init__impl__6a9atx(92)) {
        return this.consumeString2(this.d1m(), this.d1c_1, i);
      }
    }
     while (inductionVariable < closingQuote);
  this.d1c_1 = closingQuote + 1 | 0;
  return substring(this.d1m(), current, closingQuote);
};
protoOf(StringJsonLexer).i1j = function (keyToMatch, isLenient) {
  var positionSnapshot = this.d1c_1;
  try {
    if (!(this.t1h() === 6))
      return null;
    var firstKey = this.d1j(isLenient);
    if (!(firstKey === keyToMatch))
      return null;
    this.j1m();
    if (!(this.t1h() === 5))
      return null;
    return this.d1j(isLenient);
  }finally {
    this.d1c_1 = positionSnapshot;
    this.j1m();
  }
};
function StringJsonLexer_0(json, source) {
  return !json.o1b_1.q1d_1 ? new StringJsonLexer(source) : new StringJsonLexerWithComments(source);
}
function get_schemaCache(_this__u8e3s4) {
  return _this__u8e3s4.q1b_1;
}
function JsonToStringWriter() {
  this.t1b_1 = StringBuilder_init_$Create$_0(128);
}
protoOf(JsonToStringWriter).n1f = function (value) {
  this.t1b_1.ae(value);
};
protoOf(JsonToStringWriter).h1f = function (char) {
  this.t1b_1.u(char);
};
protoOf(JsonToStringWriter).j1f = function (text) {
  this.t1b_1.s(text);
};
protoOf(JsonToStringWriter).t1f = function (text) {
  printQuoted(this.t1b_1, text);
};
protoOf(JsonToStringWriter).u1b = function () {
  this.t1b_1.fe();
};
protoOf(JsonToStringWriter).toString = function () {
  return this.t1b_1.toString();
};
function createMapForCache(initialCapacity) {
  return HashMap_init_$Create$(initialCapacity);
}
//region block: post-declaration
protoOf(defer$1).rs = get_isNullable;
protoOf(defer$1).zs = get_isInline;
protoOf(defer$1).bt = get_annotations;
protoOf(JsonSerializersModuleValidator).h1b = contextual;
//endregion
//region block: init
Companion_instance = new Companion();
Companion_instance_0 = new Companion_0();
Companion_instance_1 = new Companion_1();
Companion_instance_2 = new Companion_2();
Tombstone_instance = new Tombstone();
//endregion
//region block: exports
export {
  Default_getInstance as Default_getInstancejkv49nkel8hp,
  JsonNull_getInstance as JsonNull_getInstance3cean630pgfyb,
  JsonArray as JsonArray2urf8ey7u44sd,
  JsonElement as JsonElementf07o4p6p57al,
  JsonObject as JsonObjectee06ihoeeiqj,
  JsonPrimitive_0 as JsonPrimitiveolttw629wj53,
  JsonPrimitive_1 as JsonPrimitive2fp8648nd60dn,
  JsonPrimitive_2 as JsonPrimitive1xkjzc5d7ihuv,
  JsonPrimitive as JsonPrimitive3ttzjh2ft5dnx,
  JsonUnquotedLiteral as JsonUnquotedLiteralbxup6cnomek2,
  Json_0 as Jsonsmkyu9xjl7fv,
};
//endregion

//# sourceMappingURL=kotlinx-serialization-kotlinx-serialization-json.mjs.map
