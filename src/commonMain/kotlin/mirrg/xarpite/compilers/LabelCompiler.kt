package mirrg.xarpite.compilers

import mirrg.xarpite.Frame
import mirrg.xarpite.IdentifierNode
import mirrg.xarpite.InfixLabelNode
import mirrg.xarpite.Node
import mirrg.xarpite.defineVariable

internal inline fun <T, R> Frame.compileLabel(
    node: InfixLabelNode,
    compileBody: Frame.(Node) -> T,
    create: (frameIndex: Int, variableIndex: Int, name: String, variableCount: Int, mountCount: Int, body: T) -> R,
): R {
    val label = node.label
    require(label is IdentifierNode)
    val newFrame = Frame(this)
    val variableIndex = newFrame.defineVariable("!:${label.string}")
    val body = newFrame.compileBody(node.formula)
    return create(newFrame.frameIndex, variableIndex, label.string, newFrame.nextVariableIndex, newFrame.mountCount, body)
}
