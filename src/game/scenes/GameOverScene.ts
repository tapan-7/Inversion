import Phaser from 'phaser';
import { DEFAULT_LIVES, DEPTH, GAME_HEIGHT, SCENE } from '../constants';
import { progress } from '../systems/ProgressManager';
import { MenuList } from '../ui/MenuList';
import { PALETTE } from '../world/Palette';
import { PIXEL_FONT_KEY } from '../world/PixelFont';
import { restartOnResize } from '../ui/relayout';
import { shouldShowTouchControls } from '../ui/TouchControls';
import { GAME_EVENT } from '../constants';

export interface GameOverSceneData {
  levelId: string;
}

/** Pixel-art Game Over overlay: Restart current chapter or return to Main Menu. */
export class GameOverScene extends Phaser.Scene {
  private levelId = 'chapter1';
  private leaving = false;

  constructor() {
    super(SCENE.GameOver);
  }

  init(data: GameOverSceneData): void {
    this.levelId = data?.levelId ?? 'chapter1';
    this.leaving = false;
  }

  create(): void {
    restartOnResize(this);
    const depth = DEPTH.ui + 30;
    const cx = this.scale.width / 2;

    this.add
      .rectangle(0, 0, this.scale.width, GAME_HEIGHT, PALETTE.deepNavy, 0.85)
      .setOrigin(0, 0)
      .setDepth(depth);

    // Pixel-art title with drop shadow
    this.add
      .bitmapText(cx + 2, 68, PIXEL_FONT_KEY, 'OUT OF LIVES')
      .setOrigin(0.5)
      .setScale(3)
      .setTint(PALETTE.deepNavy)
      .setDepth(depth);
    this.add
      .bitmapText(cx, 66, PIXEL_FONT_KEY, 'OUT OF LIVES')
      .setOrigin(0.5)
      .setScale(3)
      .setTint(PALETTE.danger)
      .setDepth(depth + 1);

    this.add
      .bitmapText(cx, 98, PIXEL_FONT_KEY, 'ALL LIVES LOST. TRY AGAIN?')
      .setOrigin(0.5)
      .setScale(1)
      .setTint(PALETTE.textMuted)
      .setDepth(depth + 1);

    new MenuList(
      this,
      [
        { label: () => 'RESTART', onSelect: () => this.restart() },
        { label: () => 'MAIN MENU', onSelect: () => this.menu() },
      ],
      { y: 136, rowHeight: 30, depth: depth + 1, width: 200 },
    );

    if (!shouldShowTouchControls(this.game)) {
      this.add
        .bitmapText(cx, GAME_HEIGHT - 14, PIXEL_FONT_KEY, 'R RESTART   M MAIN MENU')
        .setOrigin(0.5)
        .setTint(PALETTE.textDim)
        .setDepth(depth + 1);
    }

    const keyboard = this.input.keyboard;
    keyboard?.on('keydown-R', this.restart, this);
    keyboard?.on('keydown-M', this.menu, this);
    this.events.once(Phaser.Scenes.Events.SHUTDOWN, () => {
      keyboard?.off('keydown-R', this.restart, this);
      keyboard?.off('keydown-M', this.menu, this);
    });
  }

  private restart(): void {
    if (this.leaving) return;
    this.leaving = true;
    this.scene.stop(SCENE.UI);
    this.scene.stop(SCENE.Level);
    this.scene.stop();
    progress.startRun(this.levelId);
    this.game.events.emit(GAME_EVENT.LivesChanged, { lives: DEFAULT_LIVES, maxLives: DEFAULT_LIVES });
    this.scene.start(SCENE.Level, { levelId: this.levelId, resume: false });
  }

  private menu(): void {
    if (this.leaving) return;
    this.leaving = true;
    this.scene.stop(SCENE.UI);
    this.scene.stop(SCENE.Level);
    this.scene.stop();
    this.scene.start(SCENE.Menu);
  }
}
