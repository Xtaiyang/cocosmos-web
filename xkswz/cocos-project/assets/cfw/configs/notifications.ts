// framework notifications exports
export const Notifications = {
    Time: {
        TICK: '__cfw__.Time:TICK',
        POST_TICK: '__cfw__.Time:POST_TICK',
        SECOND: '__cfw__.Time:SECOND',
        MINUTE: '__cfw__.Time:MINUTE',
        SPAN: '__cfw__.Time:SPAN',
    },
    UI: {
        ENABLE_UI_SORTING: '__cfw__.UI:ENABLE_UI_SORTING',
        DISABLE_UI_SORTING: '__cfw__.UI:DISABLE_UI_SORTING',
    }
}

// framework inner notifications
export const __cfw_notifications__ = {
    UI: {
        OPEN: '__cfw__.UI:OPEN',
        CLOSE: '__cfw__.UI:CLOSE',
        INFO: '__cfw__.UI:INFO',
        REGISTER: '__cfw__.UI:REGISTER',
        UNREGISTER: '__cfw__.UI:UNREGISTER',
    },
    Audio: {
        DEFAULT_BUTTON: "__cfw__.Audio:DEFAULT_BUTTON",
        DEFAULT_TOGGLE: "__cfw__.Audio:DEFAULT_TOGGLE",
    },
} 