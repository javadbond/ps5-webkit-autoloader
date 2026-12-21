# راهنمای ساخت نسخه اختصاصی BuydoBit AutoLoader

این بسته شامل سورس سفارشی‌شدهٔ نسخهٔ 0.9.0 است؛ فایل اجرایی نهایی Windows یا ELF از داخل همین ZIP ساخته نشده است.

## چرا فایل EXE/ELF داخل ZIP نیست؟
آرشیو اولیه‌ای که برای سفارشی‌سازی فرستاده شد، پوشه‌های وابستگی `third_party` را به‌صورت خالی داشت و اطلاعات Git/submodule هم داخل ZIP وجود نداشت. ساخت کامل پروژه به submoduleهای اصلی و ابزار ساخت PS5 SDK نیاز دارد. بنابراین این ZIP سورس برندشده و تغییرات رابط کاربری را دارد، نه خروجی کامپایل‌شده.

## اجرای هاست نهایی روی ویندوز

فایل EXE رسمی نسخه اصلی را برای این نسخه سفارشی استفاده نکن؛ آن EXE صفحه و فایل نصب‌کنندهٔ رسمی خودش را همراه دارد. باید EXE جدیدی بسازی که از سورس BuydoBit تولید شده باشد.

پس از پایان Workflow در GitHub، از بخش Releases مخزن Fork خودت فایل `baydobit-autoloader-host_v...exe` را دریافت کن. آن را روی PC متصل به همان شبکهٔ PS5 اجرا کن (برای درگاه‌های DNS/HTTPS ممکن است Run as administrator لازم باشد و باید اجازهٔ Firewall بدهی). سپس DNS کنسول را به IP کامپیوتر میزبان تنظیم کن و از Settings → User's Guide صفحه نصب را باز کن. این روش برای نصب اولیه و ساخت میانبر است. اگر کنسول از قبل جلبریک شده، راه رسمی ساده‌تر در README پروژه، ارسال فایل ELF نصب‌کننده از طریق Payload Manager یا elfldr است. بعد از نصب، یک بار کنسول را Reboot کن و میانبر BuydoBit AutoLoader را از Homescreen باز کن.

## محل ویرایش نوشته‌ها

- صفحه اصلی‌ای که از میانبر Homescreen اجرا می‌شود: `frontend/autoloader/app.js` (متن‌ها و خطوط فارسی/انگلیسی) و `frontend/autoloader/style.css` (اندازه، رنگ، فاصله، فونت و راست‌چین بودن).
- صفحه نصب اولیه‌ای که از User's Guide باز می‌شود: `frontend/installer-page/index.html`.
- لوگوی صفحه اصلی: `assets/brand-lockup.svg`; لوگوی صفحه نصب: `frontend/installer-page/logo.svg`; آیکون PS5 و Windows: `assets/icon.svg` و خروجی‌های تولیدشده با `make icons`.

برای افزودن متن فارسی، متن را با `lang="fa"` و `dir="rtl"` قرار بده و در CSS فونت‌هایی مثل `Tahoma, Arial, sans-serif` تعریف کن. متن شماره و آدرس سایت را `dir="ltr"` بگذار تا ترتیب اعداد و دامنه به‌هم نریزد. پس از هر تغییر رابط کاربری، هاست و ELF را دوباره بساز؛ اجرای EXE قدیمی تغییرات فایل‌های سورس را نشان نمی‌دهد.

## ساخت خروجی‌ها

1. از مخزن اصلی `itsPLK/ps5-webkit-autoloader` یک Fork بساز و Fork خودت را با submoduleها دریافت کن:

   ```bash
   git clone --recurse-submodules https://github.com/<YOUR-USERNAME>/ps5-webkit-autoloader.git
   ```

2. محتوای پوشهٔ `ps5-webkit-autoloader-0.9.0` داخل این ZIP را روی پوشهٔ همان Clone کپی و فایل‌ها را جایگزین کن. پوشه‌های `third_party` را حذف نکن؛ آن‌ها باید محتوای submoduleهای Clone کامل را نگه دارند. سپس تغییرات را Commit و Push کن.

3. برای ساخت ELF نصاب و اسکریپت هاست در Linux یا WSL2 همراه Docker:

   ```bash
   BUILD_TYPE=stable ./build_release.sh
   ```

   این مرحله به Dockerfile و PS5 SDK موجود در submoduleهای پروژه نیاز دارد.

4. برای فایل EXE ویندوز، از Actions مخزن، Workflow با نام `Pre-Release On-Demand` را اجرا کن؛ Branch را روی شاخه‌ای که تغییراتت در آن است (مثلاً `main`) بگذار و برای `custom_version` عبارتی مانند `buydobit` وارد کن تا نسخه‌ای مجزا مثل `0.9.0-buydobit` ساخته شود. Workflow فایل Python هاست را با آیکون BuydoBit و PyInstaller به EXE تبدیل کرده و در Release قرار می‌دهد.

## استفاده برای هر PS5

- کامپیوتر میزبان و PS5 باید روی یک شبکهٔ محلی باشند.
- هاست BuydoBit را روی PC اجرا کن؛ برای استفاده از پورت‌های DNS/HTTPS ممکن است اجرای آن با دسترسی Administrator لازم باشد.
- DNS کنسول را مطابق IP کامپیوتر میزبان تنظیم کن و User's Guide را باز کن تا نصب اولیه انجام شود.
- پس از نصب، یک بار PS5 را Reboot کن و میانبر **BuydoBit AutoLoader** را از Homescreen اجرا کن.
- برای هر کنسول جدید، همین نصب اولیه را یک بار با همان هاست انجام بده. پس از آن صفحهٔ Autoloader از Cache خود کنسول اجرا می‌شود و برای اجرای روزمره نیازی به PC نیست.

## سازگاری با نصب قبلی

شناسهٔ داخلی برنامه (`WKAL00001`) عمداً حفظ شده است. در نتیجه نصب این نسخه روی کنسولی که میانبر اصلی WebKit Autoloader را دارد، باید همان میانبر را با عنوان و آیکون BuydoBit به‌روزرسانی کند.

## مالکیت و مجوز

این نسخهٔ برندشده بر پایهٔ پروژهٔ متن‌باز PS5 WebKit Autoloader از PLK ساخته شده است. منطق اصلی exploit/runtime و ترتیب payloadها عمداً تغییر داده نشده‌اند. فایل `LICENSE` و بخش Credits را هنگام انتشار نگه دار؛ مجوز پروژه GPL-3.0 است.
