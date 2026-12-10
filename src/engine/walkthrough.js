// Step engine for the Guided and Your turn tabs. Pure: no DOM.
// index runs 0..total; index === total means the walkthrough is done.

const GUIDED_WRONG = "Press the highlighted key, or use Next.";
const TURN_RIGHT = "Correct.";
const TURN_WRONG = "Not that key. Hint: ";

export function createWalkthrough(steps, mode) {
  const total = steps.length;
  const guided = mode === "guided";
  let index = 0;
  let message = "";

  const done = () => index >= total;

  function press(keyId) {
    if (done()) return;
    const step = steps[index];
    if (keyId === step.key) {
      index += 1;
      message = guided ? "" : TURN_RIGHT;
    } else {
      message = guided ? GUIDED_WRONG : TURN_WRONG + step.say;
    }
  }

  function next() {
    if (done()) return;
    index += 1;
    message = "";
  }

  function back() {
    if (index > 0) index -= 1;
    message = "";
  }

  function reset() {
    index = 0;
    message = "";
  }

  function view() {
    const isDone = done();
    const step = isDone ? null : steps[index];
    return {
      index,
      total,
      done: isDone,
      glowKey: guided && step ? step.key : null,
      text: step ? (guided ? step.say : step.goal) : "",
      message,
    };
  }

  return { press, next, back, reset, view };
}
