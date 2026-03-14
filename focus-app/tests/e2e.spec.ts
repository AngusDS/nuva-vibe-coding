import { test, expect } from '@playwright/test';

test.describe('Focus Training App Happy Path', () => {
  test('User can select role, play a game and see results', async ({ page }) => {
    // 1. Visit homepage
    await page.goto('http://localhost:3000/');
    
    // Check title
    await expect(page.locator('text=專注力訓練系統')).toBeVisible();

    // 2. Select Preschooler role
    await page.click('text=幼兒版');
    
    // 3. Game Menu
    await expect(page).toHaveURL(/.*\/game-menu/);
    await expect(page.locator('text=按馬錶')).toBeVisible();

    // 4. Play Reaction Timer
    // Intercept navigation or wait for the new page
    await page.click('text=按馬錶');
    await expect(page).toHaveURL(/.*\/play\?game=reaction-timer/);

    // 5. Game Logic
    // Wait for the "3, 2, 1" countdown wrapper
    // The screen says '4', '3', '2', '1' but our countdown is 3..1.
    // Wait for the actual game component to mount
    await expect(page.locator('text=請等待畫面變綠色...')).toBeVisible({ timeout: 10000 });
    
    // Wait for it to turn green
    await expect(page.locator('text=馬上點擊！')).toBeVisible({ timeout: 5000 });
    
    // Click!
    await page.click('text=馬上點擊！');
    
    // See reaction time
    await expect(page.locator('text=/反應時間: \\d+ ms/')).toBeVisible();

    // 6. Automatically navigates to result page after 500ms
    await expect(page).toHaveURL(/.*\/result/, { timeout: 3000 });

    // Check result
    await expect(page.locator('text=測驗完成！')).toBeVisible();
    await expect(page.locator('text=返回選單')).toBeVisible();
    await page.click('text=返回選單');

    // 7. Back to Game Menu
    await expect(page).toHaveURL(/.*\/game-menu/);
  });
});
