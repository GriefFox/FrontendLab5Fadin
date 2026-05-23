const size = 400;
const app = new PIXI.Application({ width: size, height: size, background: '#1a1a2e' });

document.body.appendChild(app.view);

const rect = new PIXI.Graphics();
rect.beginFill(0x4fc3f7).drawRect(-60, -30, 120, 60).endFill();
rect.position.set(app.screen.width / 2, app.screen.height / 2);

app.stage.addChild(rect);
app.ticker.add(() => rect.rotation += 0.02);
