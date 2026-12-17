# iPhone থেকে বিনামূল্যে প্রকাশের সহজ নির্দেশনা

এই ZIP-এ একটি প্রাথমিক PWA ওয়েব অ্যাপ আছে। এটি এখনো অনলাইনে প্রকাশিত নয়।

## সহজ পথ: GitHub Pages
1. Safari-তে https://github.com খুলে বিনামূল্যে অ্যাকাউন্ট তৈরি/লগইন করুন।
2. `+` বা `New repository` থেকে `hilful-fuzul` নামে Public repository তৈরি করুন।
3. ZIP ফাইলটি Files অ্যাপে Extract করুন।
4. GitHub repository-তে `Add file` > `Upload files` চাপুন।
5. Extract করা ফোল্ডারের ভেতরের সব ফাইল আপলোড করে `Commit changes` চাপুন।
6. Repository-এর `Settings` > `Pages` খুলুন।
7. `Deploy from a branch` নির্বাচন করুন, Branch `main`, folder `/ (root)` নির্বাচন করে Save করুন।
8. কিছুক্ষণ পর GitHub Pages একটি `https://...github.io/...` ঠিকানা দেবে। সেই ঠিকানাটি Safari-তে খুলুন।
9. Share > Add to Home Screen চাপুন।

## iPhone-এ ZIP খোলা
Safari-তে ZIP লিংক চাপুন, Files অ্যাপে সংরক্ষণ করুন, Files-এ ZIP-এ একবার চাপলে Extract হবে।

## নিরাপত্তা ও বাস্তব ব্যবহারের সতর্কতা
- এই সংস্করণটি শুধু ডিজাইন প্রিভিউ; কোনো বাস্তব সদস্য-ডেটা দেবেন না।
- লগইন, সদস্য ব্যবস্থাপনা, ব্যক্তিগত তথ্যের সার্ভার-সাইড অনুমতি, অনুদান/QR এবং হিসাব এখনো চালু হয়নি।
- বাস্তব সদস্যদের ঠিকানা, ফোন বা রক্তের গ্রুপ প্রকাশ্য ওয়েবসাইটে বা এই ডেমোতে আপলোড করবেন না।
- বাস্তব ডেটাবেস ও অ্যাডমিন লগইন চালুর আগে Firebase Authentication, Firestore Rules এবং Storage Rules পরীক্ষা করতে হবে।
- পেমেন্ট চালুর আগে সংগঠনের নামে অনুমোদিত মার্চেন্ট অ্যাকাউন্ট ও গেটওয়ে যাচাই লাগবে।
