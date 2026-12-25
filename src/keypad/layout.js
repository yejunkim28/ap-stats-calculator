// TI-Nspire CX II CAS keypad, drawn as plain labeled keys (no branding).
// area "top":     4-column block around the touchpad (left keys col 0, right keys col 3,
//                 ctrl / shift / var / del on row 3).
// area "pad":     the round touchpad, a 3x3 grid (arrows + click in the middle).
// area "main":    7 columns: 2 function columns, 3 digit columns, 2 operator columns.
// area "letters": 9 columns: symbols on both sides of 7 letter columns.

function k(id, label, area, row, col, extra = {}) {
  return { id, label, area, row, col, ...extra };
}

export const KEYS = [
  // top block
  k("esc", "esc", "top", 0, 0),
  k("scratchpad", "scratch", "top", 1, 0, { ariaLabel: "scratchpad" }),
  k("tab", "tab", "top", 2, 0),
  k("on", "on", "top", 0, 3, { ariaLabel: "on / home" }),
  k("doc", "doc", "top", 1, 3),
  k("menu", "menu", "top", 2, 3),
  k("ctrl", "ctrl", "top", 3, 0),
  k("shift", "shift", "top", 3, 1),
  k("var", "var", "top", 3, 2),
  k("del", "del", "top", 3, 3),

  // touchpad
  k("up", "▲", "pad", 0, 1, { ariaLabel: "up arrow" }),
  k("left", "◀", "pad", 1, 0, { ariaLabel: "left arrow" }),
  k("click", "click", "pad", 1, 1, { ariaLabel: "click (center of touchpad)" }),
  k("right", "▶", "pad", 1, 2, { ariaLabel: "right arrow" }),
  k("down", "▼", "pad", 2, 1, { ariaLabel: "down arrow" }),

  // main block
  k("equals", "=", "main", 0, 0, { ariaLabel: "equals" }),
  k("trig", "trig", "main", 0, 1),
  k("7", "7", "main", 0, 2),
  k("8", "8", "main", 0, 3),
  k("9", "9", "main", 0, 4),
  k("templates", "templ", "main", 0, 5, { ariaLabel: "templates" }),
  k("catalog", "catalog", "main", 0, 6),

  k("caret", "^", "main", 1, 0, { ariaLabel: "caret (power)" }),
  k("square", "x²", "main", 1, 1, { ariaLabel: "x squared" }),
  k("4", "4", "main", 1, 2),
  k("5", "5", "main", 1, 3),
  k("6", "6", "main", 1, 4),
  k("times", "×", "main", 1, 5, { ariaLabel: "times" }),
  k("divide", "÷", "main", 1, 6, { ariaLabel: "divide" }),

  k("exp", "eˣ", "main", 2, 0, { ariaLabel: "e to the x" }),
  k("tenpow", "10ˣ", "main", 2, 1, { ariaLabel: "10 to the x" }),
  k("1", "1", "main", 2, 2),
  k("2", "2", "main", 2, 3),
  k("3", "3", "main", 2, 4),
  k("plus", "+", "main", 2, 5, { ariaLabel: "plus" }),
  k("minus", "−", "main", 2, 6, { ariaLabel: "minus" }),

  k("lparen", "(", "main", 3, 0, { ariaLabel: "left parenthesis" }),
  k("rparen", ")", "main", 3, 1, { ariaLabel: "right parenthesis" }),
  k("0", "0", "main", 3, 2),
  k("dot", ".", "main", 3, 3, { ariaLabel: "decimal point" }),
  k("neg", "(−)", "main", 3, 4, { ariaLabel: "negative" }),
  k("enter", "enter", "main", 3, 5, { span: 2 }),

  // letter block
  ..."abcdefghijklmnopqrstuvwxyz".split("").map((c, i) =>
    k(c, c.toUpperCase(), "letters", Math.floor(i / 7), (i % 7) + 1)
  ),
  k("ee", "EE", "letters", 0, 0),
  k("question", "?!▸", "letters", 0, 8, { ariaLabel: "question mark" }),
  k("pi", "π▸", "letters", 1, 0, { ariaLabel: "pi" }),
  k("flag", "flag", "letters", 1, 8),
  k("comma", ",", "letters", 2, 0, { ariaLabel: "comma" }),
  k("return", "↵", "letters", 2, 8, { ariaLabel: "return" }),
  k("space", "space", "letters", 3, 6, { span: 2 }),
];

export const KEY_IDS = new Set(KEYS.map((key) => key.id));

export const KEY_BY_ID = new Map(KEYS.map((key) => [key.id, key]));
