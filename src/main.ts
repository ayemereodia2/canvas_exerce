const canvas = document.querySelector<HTMLCanvasElement>('#board');
if (!canvas) throw new Error('Canvas not found');

const ctx = canvas.getContext('2d');
if (!ctx) throw new Error('Canvas 2D context not available');

const buttons = document.querySelectorAll<HTMLButtonElement>('[data-angle]');

function drawAngle(degrees: number): void {
  // TODO: Draw the two lines and display the angle in degrees.
  // TODO (bonus): Draw an arc between the lines.
}

// TODO: Connect the four buttons to drawAngle.

// TODO: Display an initial angle of your choice.
