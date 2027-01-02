import {
  protoOf180f3jzyo7rfj as protoOf,
  initMetadataForClassbxx6q50dy2s7 as initMetadataForClass,
  ArrayList_init_$Create$1jemgvhi5v0js as ArrayList_init_$Create$,
  Unit_instance28fytmsmm6r23 as Unit_instance,
  Regex_init_$Create$9xrx4twz2i6q as Regex_init_$Create$,
  toString1pkumu07cwy4m as toString,
  IllegalArgumentException_init_$Create$1j1aj36nbo0wg as IllegalArgumentException_init_$Create$,
  binarySearch1nmlzx9onl5pm as binarySearch,
  LinkedHashMap_init_$Create$3t495nfs82xn as LinkedHashMap_init_$Create$,
  LinkedHashSet_init_$Create$2lru2gvxodydo as LinkedHashSet_init_$Create$,
  lazy2hsh8ze7j6ikd as lazy,
  KProperty1ca4yb4wlo496 as KProperty1,
  getPropertyCallableRef3hckxc0xueiaj as getPropertyCallableRef,
  Paire9pteg33gng7 as Pair,
  THROW_CCE2g6jy02ryeudk as THROW_CCE,
  KtMap140uvy3s5zad8 as KtMap,
  isInterface3d6p8outrmvmk as isInterface,
  VOID3gxj6tk5isa35 as VOID,
  initMetadataForInterface1egvbzx539z91 as initMetadataForInterface,
  hashCodeq5arwsb9dgti as hashCode,
  equals2au1ep9vhcato as equals,
  Companion_instance25ullnynvxd0w as Companion_instance,
  createFailure8paxfkfa5dc7 as createFailure,
  _Result___init__impl__xyqfz83a5421h46yeyh as _Result___init__impl__xyqfz8,
  substringiqarkczpya5m as substring,
  Exceptiondt2hlxn7j7vw as Exception,
  Exception_init_$Init$2jymvyiuv5u42 as Exception_init_$Init$,
  captureStack1fzi4aczwc4hg as captureStack,
  StringBuilder_init_$Create$322n630qt3r8c as StringBuilder_init_$Create$,
  charSequenceLength3278n89t01tmv as charSequenceLength,
  charSequenceGet1vxk1y5n17t1z as charSequenceGet,
  toString3dhdjl9yf50de as toString_0,
  isISOControl2rcg25qorqppr as isISOControl,
  _Char___init__impl__6a9atx1csff5kwtduxl as _Char___init__impl__6a9atx,
  Char__toInt_impl_vasixd3jl92hthlhyn7 as Char__toInt_impl_vasixd,
  Char__plus_impl_qi7pgjyhbgymrgrgr1 as Char__plus_impl_qi7pgj,
  Char19o2r8palgjof as Char,
  initMetadataForCompanion1wyw17z38v6ac as initMetadataForCompanion,
  charCodeAt1yspne1d8erbm as charCodeAt,
  initMetadataForObject1cxne3s9w65el as initMetadataForObject,
  listOf1jh22dvmctj1r as listOf,
  toList383f556t1dixk as toList,
  plus20p0vtfmu0596 as plus,
  replace3le3ie7l9k8aq as replace,
  toString30pk9tzaqopn as toString_1,
} from './kotlin-kotlin-stdlib.mjs';
//region block: imports
var imul = Math.imul;
//endregion
//region block: pre-declaration
initMetadataForClass(MatrixPosition, 'MatrixPosition');
initMetadataForClass(MatrixPositionCalculator, 'MatrixPositionCalculator');
initMetadataForInterface(MatrixPositionCalculatorHolderParseContext, 'MatrixPositionCalculatorHolderParseContext');
initMetadataForInterface(LookAheadHolderParseContext, 'LookAheadHolderParseContext');
initMetadataForInterface(SuggestingParseContext, 'SuggestingParseContext');
initMetadataForClass(DefaultParseContext, 'DefaultParseContext', VOID, VOID, [MatrixPositionCalculatorHolderParseContext, LookAheadHolderParseContext, SuggestingParseContext]);
function get_name() {
  return null;
}
initMetadataForInterface(Parser, 'Parser');
initMetadataForClass(ParseResult, 'ParseResult');
initMetadataForClass(ParseException, 'ParseException', VOID, Exception);
initMetadataForCompanion(Companion);
initMetadataForClass(CharParser, 'CharParser', VOID, VOID, [Parser]);
initMetadataForObject(EndOfInputParser, 'EndOfInputParser', VOID, VOID, [Parser]);
initMetadataForClass(FixedParser, 'FixedParser', VOID, VOID, [Parser]);
initMetadataForClass(ListParser, 'ListParser', VOID, VOID, [Parser]);
initMetadataForClass(LookAheadParser, 'LookAheadParser', VOID, VOID, [Parser]);
initMetadataForClass(map$$inlined$Parser$1, VOID, VOID, VOID, [Parser]);
initMetadataForClass(mapEx$$inlined$Parser$1, VOID, VOID, VOID, [Parser]);
initMetadataForClass(NegativeLookAheadParser, 'NegativeLookAheadParser', VOID, VOID, [Parser]);
initMetadataForClass(OptionalParser, 'OptionalParser', VOID, VOID, [Parser]);
initMetadataForClass(OrParser, 'OrParser', VOID, VOID, [Parser]);
initMetadataForClass(leftAssociative$$inlined$Parser$1, VOID, VOID, VOID, [Parser]);
initMetadataForClass(ReferenceParser, 'ReferenceParser', VOID, VOID, [Parser]);
initMetadataForClass(RegexParser, 'RegexParser', VOID, VOID, [Parser]);
initMetadataForCompanion(Companion_0);
initMetadataForClass(StringParser, 'StringParser', VOID, VOID, [Parser]);
initMetadataForObject(Tuple0, 'Tuple0');
initMetadataForClass(Tuple4, 'Tuple4');
initMetadataForClass(Tuple3, 'Tuple3');
initMetadataForClass(Tuple2, 'Tuple2');
initMetadataForClass(Tuple1, 'Tuple1');
initMetadataForClass(combine$$inlined$Parser$1, VOID, VOID, VOID, [Parser]);
//endregion
function MatrixPosition(row, column) {
  this.p6q_1 = row;
  this.q6q_1 = column;
}
protoOf(MatrixPosition).toString = function () {
  return 'MatrixPosition(row=' + this.p6q_1 + ', column=' + this.q6q_1 + ')';
};
protoOf(MatrixPosition).hashCode = function () {
  var result = this.p6q_1;
  result = imul(result, 31) + this.q6q_1 | 0;
  return result;
};
protoOf(MatrixPosition).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof MatrixPosition))
    return false;
  if (!(this.p6q_1 === other.p6q_1))
    return false;
  if (!(this.q6q_1 === other.q6q_1))
    return false;
  return true;
};
function MatrixPositionCalculator(src) {
  this.r6q_1 = src;
  var tmp = this;
  // Inline function 'kotlin.collections.mutableListOf' call
  tmp.s6q_1 = ArrayList_init_$Create$();
  var tmp_0 = this;
  // Inline function 'kotlin.collections.mutableListOf' call
  tmp_0.t6q_1 = ArrayList_init_$Create$();
  // Inline function 'kotlin.collections.plusAssign' call
  this.s6q_1.e1(0);
  // Inline function 'kotlin.text.toRegex' call
  var this_0 = '\\n|\\r\\n?';
  var result = Regex_init_$Create$(this_0).ue(this.r6q_1);
  while (!(result == null)) {
    var tmp0 = this.t6q_1;
    // Inline function 'kotlin.collections.plusAssign' call
    var element = result.bf().g2_1;
    tmp0.e1(element);
    var tmp0_0 = this.s6q_1;
    // Inline function 'kotlin.collections.plusAssign' call
    var element_0 = result.bf().h2_1 + 1 | 0;
    tmp0_0.e1(element_0);
    result = result.e();
  }
  var tmp0_1 = this.t6q_1;
  // Inline function 'kotlin.collections.plusAssign' call
  var element_1 = this.r6q_1.length;
  tmp0_1.e1(element_1);
}
protoOf(MatrixPositionCalculator).u6q = function (index) {
  // Inline function 'kotlin.require' call
  if (!(0 <= index ? index <= this.r6q_1.length : false)) {
    var message = 'index (' + index + ') is out of range for src of length ' + this.r6q_1.length;
    throw IllegalArgumentException_init_$Create$(toString(message));
  }
  // Inline function 'kotlin.let' call
  var it = binarySearch(this.s6q_1, index);
  var lineIndex = it >= 0 ? it : ((-it | 0) - 1 | 0) - 1 | 0;
  var lineStartIndex = this.s6q_1.v1(lineIndex);
  return new MatrixPosition(lineIndex + 1 | 0, (index - lineStartIndex | 0) + 1 | 0);
};
function DefaultParseContext$matrixPositionCalculator$delegate$lambda(this$0) {
  return function () {
    return new MatrixPositionCalculator(this$0.d6r());
  };
}
function DefaultParseContext$_get_matrixPositionCalculator_$ref_7b5f6z() {
  return function (p0) {
    return p0.e6r();
  };
}
function parseOrNull$parse(this$0, $parser, $start) {
  var tmp;
  if (!this$0.y6q_1 && !($parser.o() == null)) {
    this$0.y6q_1 = true;
    var tmp_0;
    try {
      tmp_0 = $parser.f6r(this$0, $start);
    }finally {
      this$0.y6q_1 = false;
    }
    var result = tmp_0;
    tmp = result;
  } else {
    tmp = $parser.f6r(this$0, $start);
  }
  return tmp;
}
function DefaultParseContext(src) {
  this.v6q_1 = src;
  this.w6q_1 = true;
  var tmp = this;
  // Inline function 'kotlin.collections.mutableMapOf' call
  tmp.x6q_1 = LinkedHashMap_init_$Create$();
  this.y6q_1 = false;
  this.z6q_1 = false;
  this.a6r_1 = 0;
  var tmp_0 = this;
  // Inline function 'kotlin.collections.mutableSetOf' call
  tmp_0.b6r_1 = LinkedHashSet_init_$Create$();
  var tmp_1 = this;
  tmp_1.c6r_1 = lazy(DefaultParseContext$matrixPositionCalculator$delegate$lambda(this));
}
protoOf(DefaultParseContext).d6r = function () {
  return this.v6q_1;
};
protoOf(DefaultParseContext).g6r = function () {
  return this.w6q_1;
};
protoOf(DefaultParseContext).h6r = function () {
  return Unit_instance;
};
protoOf(DefaultParseContext).i6r = function (_set____db54di) {
  this.z6q_1 = _set____db54di;
};
protoOf(DefaultParseContext).j6r = function () {
  return this.z6q_1;
};
protoOf(DefaultParseContext).k6r = function (_set____db54di) {
  this.a6r_1 = _set____db54di;
};
protoOf(DefaultParseContext).l6r = function () {
  return this.a6r_1;
};
protoOf(DefaultParseContext).m6r = function () {
  return this.b6r_1;
};
protoOf(DefaultParseContext).e6r = function () {
  var tmp0 = this.c6r_1;
  var tmp = KProperty1;
  // Inline function 'kotlin.getValue' call
  getPropertyCallableRef('matrixPositionCalculator', 1, tmp, DefaultParseContext$_get_matrixPositionCalculator_$ref_7b5f6z(), null);
  return tmp0.d2();
};
protoOf(DefaultParseContext).n6r = function (parser, start) {
  var tmp;
  if (this.g6r()) {
    var tmp0 = this.x6q_1;
    // Inline function 'kotlin.collections.getOrPut' call
    var key = this.h6r();
    var value = tmp0.m3(key);
    var tmp_0;
    if (value == null) {
      // Inline function 'kotlin.collections.mutableMapOf' call
      var answer = LinkedHashMap_init_$Create$();
      tmp0.e3(key, answer);
      tmp_0 = answer;
    } else {
      tmp_0 = value;
    }
    var memo = tmp_0;
    var key_0 = new Pair(parser, start);
    var tmp_1;
    // Inline function 'kotlin.collections.contains' call
    // Inline function 'kotlin.collections.containsKey' call
    if ((isInterface(memo, KtMap) ? memo : THROW_CCE()).k3(key_0)) {
      var tmp_2 = memo.m3(key_0);
      tmp_1 = (tmp_2 == null ? true : tmp_2 instanceof ParseResult) ? tmp_2 : THROW_CCE();
    } else {
      var result = parseOrNull$parse(this, parser, start);
      // Inline function 'kotlin.collections.set' call
      memo.e3(key_0, result);
      tmp_1 = result;
    }
    tmp = tmp_1;
  } else {
    tmp = parseOrNull$parse(this, parser, start);
  }
  var result_0 = tmp;
  if (result_0 == null && !this.y6q_1 && !this.j6r() && start >= this.l6r()) {
    if (start > this.l6r()) {
      this.k6r(start);
      this.m6r().h3();
    }
    if (!(parser.o() == null) && !(parser.o() === '')) {
      // Inline function 'kotlin.collections.plusAssign' call
      this.m6r().e1(parser);
    }
  }
  return result_0;
};
function get_errorPosition(_this__u8e3s4) {
  var tmp0_safe_receiver = isInterface(_this__u8e3s4, SuggestingParseContext) ? _this__u8e3s4 : null;
  return tmp0_safe_receiver == null ? null : tmp0_safe_receiver.l6r();
}
function get_matrixPositionCalculator(_this__u8e3s4) {
  var tmp0_safe_receiver = isInterface(_this__u8e3s4, MatrixPositionCalculatorHolderParseContext) ? _this__u8e3s4 : null;
  var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.e6r();
  return tmp1_elvis_lhs == null ? new MatrixPositionCalculator(_this__u8e3s4.d6r()) : tmp1_elvis_lhs;
}
function MatrixPositionCalculatorHolderParseContext() {
}
function LookAheadHolderParseContext() {
}
function SuggestingParseContext() {
}
function Parser() {
}
function ParseResult(value, start, end) {
  this.o6r_1 = value;
  this.p6r_1 = start;
  this.q6r_1 = end;
}
protoOf(ParseResult).toString = function () {
  return 'ParseResult(value=' + toString(this.o6r_1) + ', start=' + this.p6r_1 + ', end=' + this.q6r_1 + ')';
};
protoOf(ParseResult).hashCode = function () {
  var result = hashCode(this.o6r_1);
  result = imul(result, 31) + this.p6r_1 | 0;
  result = imul(result, 31) + this.q6r_1 | 0;
  return result;
};
protoOf(ParseResult).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof ParseResult))
    return false;
  if (!equals(this.o6r_1, other.o6r_1))
    return false;
  if (!(this.p6r_1 === other.p6r_1))
    return false;
  if (!(this.q6r_1 === other.q6r_1))
    return false;
  return true;
};
function parseAll(_this__u8e3s4, src, contextFactory) {
  var context = contextFactory(src);
  var tmp0_elvis_lhs = context.n6r(_this__u8e3s4, 0);
  var tmp;
  if (tmp0_elvis_lhs == null) {
    // Inline function 'kotlin.Companion.failure' call
    var exception = new ParseException(context);
    return _Result___init__impl__xyqfz8(createFailure(exception));
  } else {
    tmp = tmp0_elvis_lhs;
  }
  var result = tmp;
  if (context.n6r(get_endOfInput(), result.q6r_1) == null) {
    // Inline function 'kotlin.Companion.failure' call
    var exception_0 = new ParseException(context);
    return _Result___init__impl__xyqfz8(createFailure(exception_0));
  }
  // Inline function 'kotlin.Companion.success' call
  var value = result.o6r_1;
  return _Result___init__impl__xyqfz8(value);
}
function text(_this__u8e3s4, context) {
  return normalize(substring(context.d6r(), _this__u8e3s4.p6r_1, _this__u8e3s4.q6r_1));
}
function ParseException(context) {
  // Inline function 'kotlin.run' call
  var errorPosition = get_errorPosition(context);
  var tmp;
  if (!(errorPosition == null)) {
    var matrixPosition = get_matrixPositionCalculator(context).u6q(errorPosition);
    tmp = 'Syntax Error at ' + matrixPosition.p6q_1 + ':' + matrixPosition.q6q_1;
  } else {
    tmp = 'Syntax Error';
  }
  var tmp$ret$1 = tmp;
  Exception_init_$Init$(tmp$ret$1, this);
  captureStack(this, ParseException);
  this.r6r_1 = context;
}
function escapeDoubleQuote(_this__u8e3s4) {
  var sb = StringBuilder_init_$Create$();
  // Inline function 'kotlin.text.forEach' call
  var inductionVariable = 0;
  while (inductionVariable < charSequenceLength(_this__u8e3s4)) {
    var element = charSequenceGet(_this__u8e3s4, inductionVariable);
    inductionVariable = inductionVariable + 1 | 0;
    if (element === _Char___init__impl__6a9atx(92))
      sb.s('\\\\');
    else if (element === _Char___init__impl__6a9atx(34))
      sb.s('\\"');
    else if (element === _Char___init__impl__6a9atx(10))
      sb.s('\\n');
    else if (element === _Char___init__impl__6a9atx(13))
      sb.s('\\r');
    else if (element === _Char___init__impl__6a9atx(9))
      sb.s('\\t');
    else if (isISOControl(element)) {
      appendUnicodeChar(sb, element);
    } else
      sb.s(toString_0(element));
  }
  return sb.toString();
}
function appendUnicodeChar(_this__u8e3s4, char) {
  _this__u8e3s4.s('\\u');
  // Inline function 'kotlin.code' call
  var code = Char__toInt_impl_vasixd(char);
  _this__u8e3s4.u(toHexDigit(code >> 12 & 15));
  _this__u8e3s4.u(toHexDigit(code >> 8 & 15));
  _this__u8e3s4.u(toHexDigit(code >> 4 & 15));
  _this__u8e3s4.u(toHexDigit(code & 15));
}
function toHexDigit(_this__u8e3s4) {
  return _this__u8e3s4 < 10 ? Char__plus_impl_qi7pgj(_Char___init__impl__6a9atx(48), _this__u8e3s4) : Char__plus_impl_qi7pgj(_Char___init__impl__6a9atx(65), _this__u8e3s4 - 10 | 0);
}
function unaryMinus(_this__u8e3s4) {
  return get_ignore(toParser(_this__u8e3s4));
}
function not(_this__u8e3s4) {
  return get_not(toParser(_this__u8e3s4));
}
function toParser(_this__u8e3s4) {
  var tmp;
  if (get_isNative()) {
    tmp = new CharParser(_this__u8e3s4);
  } else {
    var tmp0 = Companion_getInstance().s6r_1;
    // Inline function 'kotlin.collections.getOrPut' call
    var key = new Char(_this__u8e3s4);
    var value = tmp0.m3(key);
    var tmp_0;
    if (value == null) {
      var answer = new CharParser(_this__u8e3s4);
      tmp0.e3(key, answer);
      tmp_0 = answer;
    } else {
      tmp_0 = value;
    }
    tmp = tmp_0;
  }
  return tmp;
}
function Companion() {
  Companion_instance_0 = this;
  var tmp = this;
  // Inline function 'kotlin.collections.mutableMapOf' call
  tmp.s6r_1 = LinkedHashMap_init_$Create$();
}
var Companion_instance_0;
function Companion_getInstance() {
  if (Companion_instance_0 == null)
    new Companion();
  return Companion_instance_0;
}
function CharParser$name$delegate$lambda(this$0) {
  return function () {
    return '"' + escapeDoubleQuote(toString_0(this$0.t6r_1)) + '"';
  };
}
function CharParser$_get_name_$ref_8aiz4u() {
  return function (p0) {
    return p0.o();
  };
}
function CharParser(char) {
  Companion_getInstance();
  this.t6r_1 = char;
  var tmp = this;
  tmp.u6r_1 = lazy(CharParser$name$delegate$lambda(this));
}
protoOf(CharParser).f6r = function (context, start) {
  if (start >= context.d6r().length)
    return null;
  if (!(charCodeAt(context.d6r(), start) === this.t6r_1))
    return null;
  return new ParseResult(new Char(this.t6r_1), start, start + 1 | 0);
};
protoOf(CharParser).o = function () {
  var tmp0 = this.u6r_1;
  var tmp = KProperty1;
  // Inline function 'kotlin.getValue' call
  getPropertyCallableRef('name', 1, tmp, CharParser$_get_name_$ref_8aiz4u(), null);
  return tmp0.d2();
};
function get_endOfInput() {
  _init_properties_EndOfInputParser_kt__7u9cg9();
  return endOfInput;
}
var endOfInput;
function EndOfInputParser() {
  this.v6r_1 = 'EOF';
}
protoOf(EndOfInputParser).f6r = function (context, start) {
  if (!(start === context.d6r().length))
    return null;
  return new ParseResult(Tuple0_instance, start, start);
};
protoOf(EndOfInputParser).o = function () {
  return this.v6r_1;
};
var EndOfInputParser_instance;
function EndOfInputParser_getInstance() {
  return EndOfInputParser_instance;
}
var properties_initialized_EndOfInputParser_kt_mp29bt;
function _init_properties_EndOfInputParser_kt__7u9cg9() {
  if (!properties_initialized_EndOfInputParser_kt_mp29bt) {
    properties_initialized_EndOfInputParser_kt_mp29bt = true;
    endOfInput = EndOfInputParser_instance;
  }
}
function fixed(value) {
  return new FixedParser(value);
}
function FixedParser(value) {
  this.w6r_1 = value;
}
protoOf(FixedParser).f6r = function (context, start) {
  return new ParseResult(this.w6r_1, start, start);
};
function unaryMinus_0(_this__u8e3s4) {
  return get_ignore(_this__u8e3s4);
}
function get_ignore(_this__u8e3s4) {
  return map(_this__u8e3s4, _get_ignore_$lambda_eyryvm);
}
function _get_ignore_$lambda_eyryvm(it) {
  return Tuple0_instance;
}
function ListParser(parser, min, max) {
  this.x6r_1 = parser;
  this.y6r_1 = min;
  this.z6r_1 = max;
}
protoOf(ListParser).f6r = function (context, start) {
  // Inline function 'kotlin.collections.mutableListOf' call
  var results = ArrayList_init_$Create$();
  var nextIndex = start;
  $l$loop_0: while (true) {
    var tmp0_elvis_lhs = context.n6r(this.x6r_1, nextIndex);
    var tmp;
    if (tmp0_elvis_lhs == null) {
      break $l$loop_0;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    var result = tmp;
    // Inline function 'kotlin.collections.plusAssign' call
    var element = result.o6r_1;
    results.e1(element);
    nextIndex = result.q6r_1;
    if (results.u1() >= this.z6r_1)
      break $l$loop_0;
  }
  if (results.u1() < this.y6r_1)
    return null;
  return new ParseResult(results, start, nextIndex);
};
function get_zeroOrMore(_this__u8e3s4) {
  return list(_this__u8e3s4);
}
function get_oneOrMore(_this__u8e3s4) {
  return list(_this__u8e3s4, 1);
}
function list(_this__u8e3s4, min, max) {
  min = min === VOID ? 0 : min;
  max = max === VOID ? 2147483647 : max;
  return new ListParser(_this__u8e3s4, min, max);
}
function get_lookAhead(_this__u8e3s4) {
  return new LookAheadParser(_this__u8e3s4);
}
function LookAheadParser(parser) {
  this.a6s_1 = parser;
}
protoOf(LookAheadParser).f6r = function (context, start) {
  var tmp;
  if (isInterface(context, LookAheadHolderParseContext)) {
    var oldIsInLookAhead = context.j6r();
    context.i6r(true);
    var tmp_0;
    try {
      tmp_0 = context.n6r(this.a6s_1, start);
    }finally {
      context.i6r(oldIsInLookAhead);
    }
    tmp = tmp_0;
  } else {
    tmp = context.n6r(this.a6s_1, start);
  }
  var result = tmp;
  if (result == null)
    return null;
  return new ParseResult(result.o6r_1, start, start);
};
function map(_this__u8e3s4, function_0) {
  // Inline function 'io.github.mirrgieriana.xarpeg.Parser' call
  return new map$$inlined$Parser$1(_this__u8e3s4, function_0);
}
function mapEx(_this__u8e3s4, function_0) {
  // Inline function 'io.github.mirrgieriana.xarpeg.Parser' call
  return new mapEx$$inlined$Parser$1(_this__u8e3s4, function_0);
}
function map$$inlined$Parser$1($this_map, $function) {
  this.b6s_1 = $this_map;
  this.c6s_1 = $function;
}
protoOf(map$$inlined$Parser$1).f6r = function (context, start) {
  var tmp$ret$0;
  $l$block_0: {
    var tmp0_elvis_lhs = context.n6r(this.b6s_1, start);
    var tmp;
    if (tmp0_elvis_lhs == null) {
      tmp$ret$0 = null;
      break $l$block_0;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    var result = tmp;
    var tmp1_elvis_lhs = this.c6s_1(result.o6r_1);
    var tmp_0;
    if (tmp1_elvis_lhs == null) {
      tmp$ret$0 = null;
      break $l$block_0;
    } else {
      tmp_0 = tmp1_elvis_lhs;
    }
    var mapped = tmp_0;
    tmp$ret$0 = new ParseResult(mapped, result.p6r_1, result.q6r_1);
  }
  return tmp$ret$0;
};
function mapEx$$inlined$Parser$1($this_mapEx, $function) {
  this.d6s_1 = $this_mapEx;
  this.e6s_1 = $function;
}
protoOf(mapEx$$inlined$Parser$1).f6r = function (context, start) {
  var tmp$ret$0;
  $l$block_0: {
    var tmp0_elvis_lhs = context.n6r(this.d6s_1, start);
    var tmp;
    if (tmp0_elvis_lhs == null) {
      tmp$ret$0 = null;
      break $l$block_0;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    var result = tmp;
    var tmp1_elvis_lhs = this.e6s_1(context, result);
    var tmp_0;
    if (tmp1_elvis_lhs == null) {
      tmp$ret$0 = null;
      break $l$block_0;
    } else {
      tmp_0 = tmp1_elvis_lhs;
    }
    var mapped = tmp_0;
    tmp$ret$0 = new ParseResult(mapped, result.p6r_1, result.q6r_1);
  }
  return tmp$ret$0;
};
function get_not(_this__u8e3s4) {
  return get_negativeLookAhead(_this__u8e3s4);
}
function get_negativeLookAhead(_this__u8e3s4) {
  return new NegativeLookAheadParser(_this__u8e3s4);
}
function NegativeLookAheadParser(parser) {
  this.f6s_1 = parser;
}
protoOf(NegativeLookAheadParser).f6r = function (context, start) {
  var tmp;
  if (isInterface(context, LookAheadHolderParseContext)) {
    var oldIsInLookAhead = context.j6r();
    context.i6r(true);
    var tmp_0;
    try {
      tmp_0 = context.n6r(this.f6s_1, start);
    }finally {
      context.i6r(oldIsInLookAhead);
    }
    tmp = tmp_0;
  } else {
    tmp = context.n6r(this.f6s_1, start);
  }
  var result = tmp;
  if (!(result == null))
    return null;
  return new ParseResult(Tuple0_instance, start, start);
};
function OptionalParser(parser) {
  this.g6s_1 = parser;
}
protoOf(OptionalParser).f6r = function (context, start) {
  var result = context.n6r(this.g6s_1, start);
  var tmp;
  if (!(result == null)) {
    tmp = new ParseResult(new Tuple1(result.o6r_1), result.p6r_1, result.q6r_1);
  } else {
    tmp = new ParseResult(new Tuple1(null), start, start);
  }
  return tmp;
};
function get_optional(_this__u8e3s4) {
  return new OptionalParser(_this__u8e3s4);
}
function OrParser(parsers) {
  this.h6s_1 = parsers;
}
protoOf(OrParser).f6r = function (context, start) {
  // Inline function 'kotlin.collections.forEach' call
  var _iterator__ex2g4s = this.h6s_1.v();
  while (_iterator__ex2g4s.f()) {
    var element = _iterator__ex2g4s.e();
    var result = context.n6r(element, start);
    if (!(result == null))
      return result;
  }
  return null;
};
function plus_0(_this__u8e3s4, other) {
  return new OrParser(listOf([_this__u8e3s4, other]));
}
function or(parsers) {
  return new OrParser(toList(parsers));
}
function plus_1(_this__u8e3s4, other) {
  return new OrParser(plus(_this__u8e3s4.h6s_1, other));
}
function normalize(_this__u8e3s4) {
  return replace(replace(_this__u8e3s4, '\r\n', '\n'), '\r', '\n');
}
function leftAssociative(term, operator, combinator) {
  // Inline function 'io.github.mirrgieriana.xarpeg.Parser' call
  return new leftAssociative$$inlined$Parser$1(term, operator, combinator);
}
function leftAssociative$$inlined$Parser$1($term, $operator, $combinator) {
  this.i6s_1 = $term;
  this.j6s_1 = $operator;
  this.k6s_1 = $combinator;
}
protoOf(leftAssociative$$inlined$Parser$1).f6r = function (context, start) {
  var tmp$ret$0;
  $l$block: {
    var tmp0_elvis_lhs = context.n6r(this.i6s_1, start);
    var tmp;
    if (tmp0_elvis_lhs == null) {
      tmp$ret$0 = null;
      break $l$block;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    var result = tmp;
    $l$loop_0: while (true) {
      var tmp1_elvis_lhs = context.n6r(this.j6s_1, result.q6r_1);
      var tmp_0;
      if (tmp1_elvis_lhs == null) {
        break $l$loop_0;
      } else {
        tmp_0 = tmp1_elvis_lhs;
      }
      var operatorResult = tmp_0;
      var tmp2_elvis_lhs = context.n6r(this.i6s_1, operatorResult.q6r_1);
      var tmp_1;
      if (tmp2_elvis_lhs == null) {
        break $l$loop_0;
      } else {
        tmp_1 = tmp2_elvis_lhs;
      }
      var rightResult = tmp_1;
      result = new ParseResult(this.k6s_1(result.o6r_1, operatorResult.o6r_1, rightResult.o6r_1), result.p6r_1, rightResult.q6r_1);
    }
    tmp$ret$0 = result;
  }
  return tmp$ret$0;
};
function ref(getter) {
  return new ReferenceParser(getter);
}
function _get_parser__ooioy4($this) {
  var tmp0 = $this.m6s_1;
  var tmp = KProperty1;
  // Inline function 'kotlin.getValue' call
  getPropertyCallableRef('parser', 1, tmp, ReferenceParser$_get_parser_$ref_4t7dh1(), null);
  return tmp0.d2();
}
function ReferenceParser$parser$delegate$lambda(this$0) {
  return function () {
    return this$0.l6s_1();
  };
}
function ReferenceParser$_get_parser_$ref_4t7dh1() {
  return function (p0) {
    return _get_parser__ooioy4(p0);
  };
}
function ReferenceParser(parserGetter) {
  this.l6s_1 = parserGetter;
  var tmp = this;
  tmp.m6s_1 = lazy(ReferenceParser$parser$delegate$lambda(this));
}
protoOf(ReferenceParser).f6r = function (context, start) {
  return context.n6r(_get_parser__ooioy4(this), start);
};
function unaryMinus_1(_this__u8e3s4) {
  return get_ignore(toParser_0(_this__u8e3s4));
}
function unaryPlus(_this__u8e3s4) {
  return toParser_0(_this__u8e3s4);
}
function toParser_0(_this__u8e3s4) {
  return new RegexParser(_this__u8e3s4);
}
function RegexParser$name$delegate$lambda(this$0) {
  return function () {
    return this$0.n6s_1.toString();
  };
}
function RegexParser$_get_name_$ref_swnt83() {
  return function (p0) {
    return p0.o();
  };
}
function RegexParser(regex) {
  this.n6s_1 = regex;
  var tmp = this;
  tmp.o6s_1 = lazy(RegexParser$name$delegate$lambda(this));
}
protoOf(RegexParser).f6r = function (context, start) {
  var tmp0_elvis_lhs = this.n6s_1.ye(context.d6r(), start);
  var tmp;
  if (tmp0_elvis_lhs == null) {
    return null;
  } else {
    tmp = tmp0_elvis_lhs;
  }
  var matchResult = tmp;
  return new ParseResult(matchResult, start, matchResult.bf().h2_1 + 1 | 0);
};
protoOf(RegexParser).o = function () {
  var tmp0 = this.o6s_1;
  var tmp = KProperty1;
  // Inline function 'kotlin.getValue' call
  getPropertyCallableRef('name', 1, tmp, RegexParser$_get_name_$ref_swnt83(), null);
  return tmp0.d2();
};
function unaryMinus_2(_this__u8e3s4) {
  return get_ignore(toParser_1(_this__u8e3s4));
}
function unaryPlus_0(_this__u8e3s4) {
  return toParser_1(_this__u8e3s4);
}
function toParser_1(_this__u8e3s4) {
  var tmp;
  if (get_isNative()) {
    tmp = new StringParser(_this__u8e3s4);
  } else {
    // Inline function 'kotlin.collections.getOrPut' call
    var this_0 = Companion_getInstance_0().p6s_1;
    var value = this_0.m3(_this__u8e3s4);
    var tmp_0;
    if (value == null) {
      var answer = new StringParser(_this__u8e3s4);
      this_0.e3(_this__u8e3s4, answer);
      tmp_0 = answer;
    } else {
      tmp_0 = value;
    }
    tmp = tmp_0;
  }
  return tmp;
}
function Companion_0() {
  Companion_instance_1 = this;
  var tmp = this;
  // Inline function 'kotlin.collections.mutableMapOf' call
  tmp.p6s_1 = LinkedHashMap_init_$Create$();
}
var Companion_instance_1;
function Companion_getInstance_0() {
  if (Companion_instance_1 == null)
    new Companion_0();
  return Companion_instance_1;
}
function StringParser$name$delegate$lambda(this$0) {
  return function () {
    return '"' + escapeDoubleQuote(this$0.q6s_1) + '"';
  };
}
function StringParser$_get_name_$ref_fqg8l9() {
  return function (p0) {
    return p0.o();
  };
}
function StringParser(string) {
  Companion_getInstance_0();
  this.q6s_1 = string;
  var tmp = this;
  tmp.r6s_1 = lazy(StringParser$name$delegate$lambda(this));
}
protoOf(StringParser).f6r = function (context, start) {
  var nextIndex = start + this.q6s_1.length | 0;
  if (nextIndex > context.d6r().length)
    return null;
  var index = 0;
  while (index < this.q6s_1.length) {
    if (!(charCodeAt(context.d6r(), start + index | 0) === charCodeAt(this.q6s_1, index)))
      return null;
    index = index + 1 | 0;
  }
  return new ParseResult(this.q6s_1, start, nextIndex);
};
protoOf(StringParser).o = function () {
  var tmp0 = this.r6s_1;
  var tmp = KProperty1;
  // Inline function 'kotlin.getValue' call
  getPropertyCallableRef('name', 1, tmp, StringParser$_get_name_$ref_fqg8l9(), null);
  return tmp0.d2();
};
function Tuple0() {
}
var Tuple0_instance;
function Tuple0_getInstance() {
  return Tuple0_instance;
}
function Tuple4(a, b, c, d) {
  this.s6s_1 = a;
  this.t6s_1 = b;
  this.u6s_1 = c;
  this.v6s_1 = d;
}
protoOf(Tuple4).toString = function () {
  return 'Tuple4(a=' + toString_1(this.s6s_1) + ', b=' + toString_1(this.t6s_1) + ', c=' + toString_1(this.u6s_1) + ', d=' + toString_1(this.v6s_1) + ')';
};
protoOf(Tuple4).hashCode = function () {
  var result = this.s6s_1 == null ? 0 : hashCode(this.s6s_1);
  result = imul(result, 31) + (this.t6s_1 == null ? 0 : hashCode(this.t6s_1)) | 0;
  result = imul(result, 31) + (this.u6s_1 == null ? 0 : hashCode(this.u6s_1)) | 0;
  result = imul(result, 31) + (this.v6s_1 == null ? 0 : hashCode(this.v6s_1)) | 0;
  return result;
};
protoOf(Tuple4).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof Tuple4))
    return false;
  if (!equals(this.s6s_1, other.s6s_1))
    return false;
  if (!equals(this.t6s_1, other.t6s_1))
    return false;
  if (!equals(this.u6s_1, other.u6s_1))
    return false;
  if (!equals(this.v6s_1, other.v6s_1))
    return false;
  return true;
};
function Tuple3(a, b, c) {
  this.w6s_1 = a;
  this.x6s_1 = b;
  this.y6s_1 = c;
}
protoOf(Tuple3).toString = function () {
  return 'Tuple3(a=' + toString_1(this.w6s_1) + ', b=' + toString_1(this.x6s_1) + ', c=' + toString_1(this.y6s_1) + ')';
};
protoOf(Tuple3).hashCode = function () {
  var result = this.w6s_1 == null ? 0 : hashCode(this.w6s_1);
  result = imul(result, 31) + (this.x6s_1 == null ? 0 : hashCode(this.x6s_1)) | 0;
  result = imul(result, 31) + (this.y6s_1 == null ? 0 : hashCode(this.y6s_1)) | 0;
  return result;
};
protoOf(Tuple3).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof Tuple3))
    return false;
  if (!equals(this.w6s_1, other.w6s_1))
    return false;
  if (!equals(this.x6s_1, other.x6s_1))
    return false;
  if (!equals(this.y6s_1, other.y6s_1))
    return false;
  return true;
};
function Tuple2(a, b) {
  this.z6s_1 = a;
  this.a6t_1 = b;
}
protoOf(Tuple2).toString = function () {
  return 'Tuple2(a=' + toString_1(this.z6s_1) + ', b=' + toString_1(this.a6t_1) + ')';
};
protoOf(Tuple2).hashCode = function () {
  var result = this.z6s_1 == null ? 0 : hashCode(this.z6s_1);
  result = imul(result, 31) + (this.a6t_1 == null ? 0 : hashCode(this.a6t_1)) | 0;
  return result;
};
protoOf(Tuple2).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof Tuple2))
    return false;
  if (!equals(this.z6s_1, other.z6s_1))
    return false;
  if (!equals(this.a6t_1, other.a6t_1))
    return false;
  return true;
};
function Tuple1(a) {
  this.b6t_1 = a;
}
protoOf(Tuple1).toString = function () {
  return 'Tuple1(a=' + toString_1(this.b6t_1) + ')';
};
protoOf(Tuple1).hashCode = function () {
  return this.b6t_1 == null ? 0 : hashCode(this.b6t_1);
};
protoOf(Tuple1).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof Tuple1))
    return false;
  if (!equals(this.b6t_1, other.b6t_1))
    return false;
  return true;
};
function times(_this__u8e3s4, other) {
  return combine(_this__u8e3s4, other, times$lambda);
}
function times_0(_this__u8e3s4, other) {
  return combine(_this__u8e3s4, other, times$lambda_0);
}
function times_1(_this__u8e3s4, other) {
  return combine(_this__u8e3s4, other, times$lambda_1);
}
function times_2(_this__u8e3s4, other) {
  return combine(_this__u8e3s4, other, times$lambda_2);
}
function times_3(_this__u8e3s4, other) {
  return combine(_this__u8e3s4, other, times$lambda_3);
}
function times_4(_this__u8e3s4, other) {
  return combine(_this__u8e3s4, other, times$lambda_4);
}
function times_5(_this__u8e3s4, other) {
  return combine(_this__u8e3s4, other, times$lambda_5);
}
function times_6(_this__u8e3s4, other) {
  return combine(_this__u8e3s4, other, times$lambda_6);
}
function times_7(_this__u8e3s4, other) {
  return combine(_this__u8e3s4, other, times$lambda_7);
}
function times_8(_this__u8e3s4, other) {
  return combine(_this__u8e3s4, other, times$lambda_8);
}
function times_9(_this__u8e3s4, other) {
  return combine(_this__u8e3s4, other, times$lambda_9);
}
function times_10(_this__u8e3s4, other) {
  return combine(_this__u8e3s4, other, times$lambda_10);
}
function times_11(_this__u8e3s4, other) {
  return combine(_this__u8e3s4, other, times$lambda_11);
}
function times_12(_this__u8e3s4, other) {
  return combine(_this__u8e3s4, other, times$lambda_12);
}
function combine(left, right, function_0) {
  // Inline function 'io.github.mirrgieriana.xarpeg.Parser' call
  return new combine$$inlined$Parser$1(left, right, function_0);
}
function times$lambda(_unused_var__etf5q3, _unused_var__etf5q3_0) {
  return Tuple0_instance;
}
function times$lambda_0(a, _unused_var__etf5q3) {
  return a;
}
function times$lambda_1(_unused_var__etf5q3, b) {
  return b;
}
function times$lambda_2(a, b) {
  return new Tuple4(a.w6s_1, a.x6s_1, a.y6s_1, b);
}
function times$lambda_3(a, b) {
  return new Tuple3(a.z6s_1, a.a6t_1, b.b6t_1);
}
function times$lambda_4(a, b) {
  return new Tuple2(a, b.b6t_1);
}
function times$lambda_5(a, b) {
  return new Tuple2(a, b);
}
function times$lambda_6(a, _unused_var__etf5q3) {
  return a;
}
function times$lambda_7(a, _unused_var__etf5q3) {
  return a;
}
function times$lambda_8(a, b) {
  return new Tuple3(a, b.z6s_1, b.a6t_1);
}
function times$lambda_9(a, b) {
  return new Tuple2(a.b6t_1, b.b6t_1);
}
function times$lambda_10(a, _unused_var__etf5q3) {
  return a;
}
function times$lambda_11(_unused_var__etf5q3, b) {
  return b;
}
function times$lambda_12(a, b) {
  return new Tuple3(a.z6s_1, a.a6t_1, b);
}
function combine$$inlined$Parser$1($left, $right, $function) {
  this.c6t_1 = $left;
  this.d6t_1 = $right;
  this.e6t_1 = $function;
}
protoOf(combine$$inlined$Parser$1).f6r = function (context, start) {
  var tmp$ret$0;
  $l$block_0: {
    var tmp0_elvis_lhs = context.n6r(this.c6t_1, start);
    var tmp;
    if (tmp0_elvis_lhs == null) {
      tmp$ret$0 = null;
      break $l$block_0;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    var resultL = tmp;
    var tmp1_elvis_lhs = context.n6r(this.d6t_1, resultL.q6r_1);
    var tmp_0;
    if (tmp1_elvis_lhs == null) {
      tmp$ret$0 = null;
      break $l$block_0;
    } else {
      tmp_0 = tmp1_elvis_lhs;
    }
    var resultR = tmp_0;
    tmp$ret$0 = new ParseResult(this.e6t_1(resultL.o6r_1, resultR.o6r_1), resultL.p6r_1, resultR.q6r_1);
  }
  return tmp$ret$0;
};
function get_isNative() {
  return isNative;
}
var isNative;
//region block: post-declaration
protoOf(FixedParser).o = get_name;
protoOf(ListParser).o = get_name;
protoOf(LookAheadParser).o = get_name;
protoOf(map$$inlined$Parser$1).o = get_name;
protoOf(mapEx$$inlined$Parser$1).o = get_name;
protoOf(NegativeLookAheadParser).o = get_name;
protoOf(OptionalParser).o = get_name;
protoOf(OrParser).o = get_name;
protoOf(leftAssociative$$inlined$Parser$1).o = get_name;
protoOf(ReferenceParser).o = get_name;
protoOf(combine$$inlined$Parser$1).o = get_name;
//endregion
//region block: init
EndOfInputParser_instance = new EndOfInputParser();
Tuple0_instance = new Tuple0();
isNative = false;
//endregion
//region block: exports
export {
  get_endOfInput as get_endOfInput3nxtkoaaqbbyg,
  fixed as fixed1gmh6x68e7lle,
  leftAssociative as leftAssociative2zbhd8obc6iem,
  get_lookAhead as get_lookAheadss50qu5pm6wr,
  mapEx as mapEx19xo98va7wdtx,
  map as map2cp77jm7bigzp,
  normalize as normalizei4x3apwqcusi,
  not as not3eqknc87yxlt1,
  get_oneOrMore as get_oneOrMore3am7unqkh8sxd,
  get_optional as get_optional2kmmfjxuqwddx,
  or as or1miefs360ju75,
  plus_1 as plust7dufx4rb9n0,
  plus_0 as plus28pzjpgcwg7kf,
  ref as ref392bfws1qrqeb,
  times_2 as timesx9qu04ppkzbc,
  times as times1pvdg20ipzycx,
  times_12 as times18tgd1t0ttj3q,
  times_0 as times36vy7z61g2mc3,
  times_7 as times2uggtb25qn5k3,
  times_9 as times3giu662zavx88,
  times_1 as times3dxrj5bwrcaic,
  times_6 as times19od9kb5odo0o,
  times_3 as times12u623ja0wce2,
  times_11 as times1lp4ztokuqmp5,
  times_10 as timesg66et7iow5xh,
  times_4 as times1n8h70gbf9414,
  times_5 as times24vk6zpl3gtbj,
  times_8 as timestmnxye14tvzu,
  unaryMinus_1 as unaryMinus1l4d8a6o8tt0l,
  unaryMinus as unaryMinus30lepxojemh4c,
  unaryMinus_2 as unaryMinus28te7h5hnwqo1,
  unaryMinus_0 as unaryMinusdxvbyycd5i2b,
  unaryPlus_0 as unaryPlus3th29so4bwvdp,
  unaryPlus as unaryPlus2zw5mben19sp3,
  get_zeroOrMore as get_zeroOrMore3moq91vlzvtyj,
  DefaultParseContext as DefaultParseContextr4c21yxwfe3v,
  get_name as get_name1n4xuubpf72qa,
  Parser as Parser1e6dy22kvt2cz,
  parseAll as parseAll3vpabu97vlq6v,
  text as textfhi2ork5ifug,
};
//endregion

//# sourceMappingURL=xarpeg.mjs.map
