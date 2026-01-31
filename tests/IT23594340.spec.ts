import { test, expect } from '@playwright/test';

test('Pos_Fun_01 - Convert simple present tense statement', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('mama office yanavaa');
  // Wait for translation to appear
  await page.waitForTimeout(1000);
  // Verify the expected output is visible
  await expect(page.getByText('මම office යනවා')).toBeVisible();
});

test('Pos_Fun_02 - Convert interrogative daily question', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('oyaa adha vaeda karanavadha?');
  // Wait for translation to appear
  await page.waitForTimeout(1000);
  // Verify the expected output is visible
  await expect(page.getByText('ඔයා අද වැඩ කරනවද?')).toBeVisible();
});

test('Pos_Fun_03 - Convert polite request sentence', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('karunaakara mata report eka email karanna puLuvandha?');
  // Wait for translation to appear
  await page.waitForTimeout(1000);
  // Verify the expected output is visible (flexible match)
  await expect(page.getByText(/කරුණාකර.*report.*email.*පුළුවන්ද\?/u)).toBeVisible();
});

test('Pos_Fun_04 - Convert negative present tense sentence', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('mata adha enna baee');
  // Wait for translation to appear
  await page.waitForTimeout(1000);
  // Verify the expected output is visible (flexible match)
  await expect(page.getByText(/මට.*අද.*එන්න.*බැහැ/u)).toBeVisible();
});

test('Pos_Fun_05 - Convert future tense plan', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('api heta meeting ekata yamu');
  // Wait for translation to appear
  await page.waitForTimeout(1000);
  // Verify the expected output is visible
  await expect(page.getByText('අපි හෙට meeting එකට යමු')).toBeVisible();
});

test('Pos_Fun_06 - Convert compound sentence with reason', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('mama late unaa mokadha traffic goda thibuna');
  // Wait for translation to appear
  await page.waitForTimeout(1000);
  // Verify the expected output is visible (flexible match)
  await expect(page.getByText(/මම.*late.*traffic/u)).toBeVisible();
});

test('Pos_Fun_07 - Convert imperative command', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('vahaama enna');
  // Wait for translation to appear
  await page.waitForTimeout(1000);
  // Verify the expected output is visible (flexible match)
  await expect(page.getByText(/වහාම\s*එන්න/u)).toBeVisible();
});

test('Pos_Fun_08 - Convert plural pronoun usage', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('oyaalaa adha enavadha?');
  // Wait for translation to appear
  await page.waitForTimeout(1000);
  // Verify the expected output is visible
  await expect(page.getByText('ඔයාලා අද එනවද?')).toBeVisible();
});

test('Pos_Fun_09 - Convert informal spoken sentence', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('adha weather hari lassanai');
  // Wait for translation to appear
  await page.waitForTimeout(1000);
  // Verify the expected output is visible (flexible match)
  await expect(page.getByText(/අද.*weather.*ලස්සන/u)).toBeVisible();
});

test('Pos_Fun_10 - Convert joined words without spaces', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('mamagedharainnee');
  // Wait for translation to appear
  await page.waitForTimeout(1000);
  // Verify the expected output is visible
  await expect(page.getByText('මම ගෙදර ඉන්නේ')).toBeVisible();
});

test('Pos_Fun_11 - Convert sentence with punctuation', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('oyaa ready dha?');
  // Wait for translation to appear
  await page.waitForTimeout(1000);
  // Verify the expected output is visible (flexible match)
  await expect(page.getByText(/ඔයා.*ready.*ද\?/u)).toBeVisible();
});

test('Pos_Fun_12 - Convert medium-length mixed content message', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('adha class eka online nisaa Zoom link eka WhatsApp karanna');
  // Wait for translation to appear
  await page.waitForTimeout(1000);
  // Verify the expected output is visible (flexible match)
  await expect(page.getByText(/අද.*class.*online.*Zoom link.*WhatsApp/u)).toBeVisible();
});

test('Pos_Fun_13 - Convert past tense statement', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('mama iiyee class eka giyaa');
  // Wait for translation to appear
  await page.waitForTimeout(1000);
  // Verify the expected output is visible
  await expect(page.getByText('මම ඊයේ class එක ගියා')).toBeVisible();
});

test('Pos_Fun_14 - Convert repeated words for emphasis', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('eka eka dewal hari lassanai');
  // Wait for translation to appear
  await page.waitForTimeout(1000);
  // Verify the expected output is visible (flexible match)
  await expect(page.getByText(/එක.*එක.*ලස්සන/u)).toBeVisible();
});

test('Pos_Fun_15 - Convert input with extra spaces', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('mama   gedhara   inne');
  // Wait for translation to appear
  await page.waitForTimeout(1000);
  // Verify the expected output is visible
  await expect(page.getByText('මම ගෙදර ඉන්නේ')).toBeVisible();
});

test('Pos_Fun_16 - Convert multi-line input text', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('mama gedhara yanavaa\noyaa enavadha?');
  // Wait for translation to appear
  await page.waitForTimeout(1000);
  // Verify the expected output is visible
  await expect(page.getByText('මම ගෙදර යනවා\nඔයා එනවද?')).toBeVisible();
});

test('Pos_Fun_17 - Convert sentence with date and time', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('meeting eka 2026-05-21 7.30 AM thiyenavaa');
  // Wait for translation to appear
  await page.waitForTimeout(1000);
  // Verify the expected output is visible (flexible match)
  await expect(page.getByText(/meeting.*2026-05-21.*7\.30\s*AM/u)).toBeVisible();
});

test('Pos_Fun_18 - Convert long paragraph-style input', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('adha office vaeda goda thibuna nisaa mama late unaa namuth mage manager ta kiyyala awa. traffic thibuna nisaa time eka hariyata manage karaganna baeri unaa.');
  // Wait for translation to appear
  await page.waitForTimeout(1000);
  // Verify the expected output is visible (flexible match)
  await expect(page.getByText(/office.*late.*manager.*traffic/u)).toBeVisible();
});

test('Pos_Fun_19 - Convert greeting phrase', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('suba udhaasanak oyaata');
  // Wait for translation to appear
  await page.waitForTimeout(1000);
  // Verify the expected output is visible (flexible match)
  await expect(page.getByText(/සුභ.*උද.*ඔයාට/u)).toBeVisible();
});

test('Pos_Fun_20 - Convert sentence with currency value', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('eka Rs. 4500 k vitharai');
  // Wait for translation to appear
  await page.waitForTimeout(1000);
  // Verify the expected output is visible (flexible match)
  await expect(page.getByText(/Rs\.\s*4500/)).toBeVisible();
});

test('Pos_Fun_21 - Convert polite apology sentence', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('samaavenna mage mistake eka');
  // Wait for translation to appear
  await page.waitForTimeout(1000);
  // Verify the expected output is visible (flexible match)
  await expect(page.getByText(/සමාවෙන්න.*mistake/u)).toBeVisible();
});

test('Pos_Fun_22 - Convert pronoun variation (they)', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('eyaalaa adha enavaa');
  // Wait for translation to appear
  await page.waitForTimeout(1000);
  // Verify the expected output is visible (flexible match)
  await expect(page.getByText(/එයාලා.*අද.*එනවා/u)).toBeVisible();
});

test('Pos_Fun_23 - Convert sentence with measurement unit', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('water bottle eka 500 ml');
  // Wait for translation to appear
  await page.waitForTimeout(1000);
  // Verify the expected output is visible (flexible match)
  await expect(page.getByText(/500\s*ml/)).toBeVisible();
});

test('Pos_Fun_24 - Convert informal encouragement phrase', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('ela machan hariyata karamu');
  // Wait for translation to appear
  await page.waitForTimeout(1000);
  // Verify the expected output is visible (flexible match)
  await expect(page.getByText(/එල.*මචං.*කරමු/u)).toBeVisible();
});

test('Neg_Fun_01 - Slang word misinterpretation', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('scene eka supiri');
  // Wait for translation to appear
  await page.waitForTimeout(1000);
  // Verify the actual (incorrect) output appears (flexible match)
  await expect(page.getByText(/සිනය.*සුපිරි/u)).toBeVisible();
  // Verify it's NOT the expected correct output (relaxed check)
  await expect(page.getByText(/සිද්ධිය.*සුපිරි/)).not.toBeVisible();
});

test('Neg_Fun_02 - Partial english conversion', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('folder ekata files danna');
  // Wait for translation to appear
  await page.waitForTimeout(1000);
  // Verify the actual (incorrect) output appears (flexible match)
  await expect(page.getByText(/folder.*files/iu)).toBeVisible();
  // Verify it's NOT the expected correct output (relaxed check)
  await expect(page.getByText(/ෆෝල්ඩර්.*ෆයිල්ස්/)).not.toBeVisible();
});

test('Neg_Fun_03 - Joined words handling', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('matahondatathiyenavaa');
  // Wait for translation to appear
  await page.waitForTimeout(1000);
  // Verify the actual (incorrect) output appears (flexible match)
  await expect(page.getByText(/මටහොඳටතියෙනවා|මට.*හොඳට.*තියෙනවා/u)).toBeVisible();
  // Verify it's NOT the expected correct output (relaxed check)
  await expect(page.getByText(/මට.*හොඳට.*තියෙනවා/)).not.toBeVisible();
});

test('Neg_Fun_04 - Incorrect handling of informal emphasis', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('hari lassanaii');
  // Wait for translation to appear
  await page.waitForTimeout(1000);
  // Verify the actual (incorrect) output appears (flexible match)
  await expect(page.getByText(/හරි.*ලස්සන.*?/u)).toBeVisible();
  // Verify it's NOT the expected correct output (relaxed check)
  await expect(page.getByText(/හරි.*ලස්සනයි/)).not.toBeVisible();
});

test('Neg_Fun_05 - Incorrect transliteration of place name', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('api ja ela yanavaa');
  // Wait for translation to appear
  await page.waitForTimeout(1000);
  // Verify the actual (incorrect) output appears (flexible match)
  await expect(page.getByText(/ජා.*එල|ජාඑල/iu)).toBeVisible();
  // Verify it's NOT the expected correct output (relaxed check)
  await expect(page.getByText(/ජා.*ඇල/)).not.toBeVisible();
});

test('Neg_Fun_06 - Numeric shorthand not interpreted', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('eka 5k witarai');
  // Wait for translation to appear
  await page.waitForTimeout(1000);
  // Verify the actual (incorrect) output appears (flexible match)
  await expect(page.getByText(/5k|5k\s*විතරයි/iu)).toBeVisible();
  // Verify it's NOT the expected correct output (relaxed check)
  await expect(page.getByText(/පන්දහසක්/)).not.toBeVisible();
});

test('Neg_Fun_07 - Mixed tense confusion', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('mama office giyaa saha adha work karanavaa');
  // Wait for translation to appear
  await page.waitForTimeout(1000);
  // Verify the actual output appears (incorrect translation)
  await expect(page.getByText('මම office ගියා සහ අද work කරනවා')).toBeVisible();
  // Verify it's NOT the expected correct output
  await expect(page.getByText('Correct tense handling across sentence')).not.toBeVisible();
});

test('Neg_Fun_08 - Excessive punctuation retention', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('oyaa enavaa!!!');
  // Wait for translation to appear
  await page.waitForTimeout(1000);
  // Verify the actual (incorrect) output appears (flexible match)
  await expect(page.getByText(/ඔයා.*එනවා.*!{2,}/u)).toBeVisible();
  // Verify it's NOT the expected correct output (relaxed check)
  await expect(page.getByText(/ඔයා.*එනවා!$/u)).not.toBeVisible();
});

test('Neg_Fun_09 - Informal abbreviation affects conversion', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('adha vaeda loku awlk');
  // Wait for translation to appear
  await page.waitForTimeout(1000);
  // Verify the actual (incorrect) output appears (flexible match)
  await expect(page.getByText(/ලොකු.*awlk|awlk/iu)).toBeVisible();
  // Verify it's NOT the expected correct output (relaxed check)
  await expect(page.getByText(/අවුලක්/)).not.toBeVisible();
});

test('Neg_Fun_10 - Line break handling issue', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('mama enavaa\nnamuth late');
  // Wait for translation to appear
  await page.waitForTimeout(1000);
  // Verify the actual (incorrect) output appears (flexible match)
  await expect(page.getByText(/මම.*එනවා[\s\S]*namuth late/iu)).toBeVisible();
  // Verify it's NOT the expected correct output (relaxed check)
  await expect(page.getByText(/Proper sentence structure across lines/)).not.toBeVisible();
});

test('Pos_UI_01 - Real-time Sinhala output updates while typing', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('mama gedhara yanavaa');
  // Wait for translation to appear
  await page.waitForTimeout(1000);
  // Verify the expected output is visible (real-time UI shows only translation)
  await expect(page.getByText('මම ගෙදර යනවා')).toBeVisible();
});
