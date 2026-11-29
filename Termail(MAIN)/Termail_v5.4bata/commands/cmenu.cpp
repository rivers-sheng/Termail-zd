#include "commands.h"
#include "terminal/terminal.h"
#include "utils/utils.h"

void CommandRegistry::registerCmenuCommands(TerminalWidget* ui) {

    const QString removedMsg =
        "busybox 已于 2026/11/29 从 Termail 移除。\n"
        "如需使用扩展命令，请自行安装 Termux 或 busybox。\n";

    // cmenu
    registerCommand("cmenu", [ui, removedMsg](const QStringList&) {
        ui->appendOutput(removedMsg, ERROR_COLOR);
    }, "busybox菜单（已移除）", "cmenu");

    // get-busybox
    registerCommand("get-busybox", [ui, removedMsg](const QStringList&) {
        ui->appendOutput(removedMsg, ERROR_COLOR);
    }, "安装busybox（已移除）", "get-busybox");

    // bb
    registerCommand("bb", [ui, removedMsg](const QStringList&) {
        ui->appendOutput(removedMsg, ERROR_COLOR);
    }, "busybox快捷调用（已移除）", "bb <命令>");
}