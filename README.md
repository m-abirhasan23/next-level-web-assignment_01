### Explain the difference between any, unknown, and never types in TypeScript

- any দিয়ে মুলতে আমরা টাইপস্ক্রিপ্ট এর টাইপ চেকিং সবকিছুকেই এলাউ অর্থাৎ নিদিষ্ট ভেরিয়েবল এ আমাদের আগে থেকে ডিক্লায়ার করে দিতে হয় না যে ভেরিয়েবলের ভিতরে কি ধরনের ডাটা স্টোর হবে টাইপস্ক্রিপ্ট কম্পাইলার এক্সপেক্ট করে যেকোনো ধরনের ডাটা

- unknown কে বলা হয় any এর সেইফ ভার্শন কারন unknown দিয়েও কোনো ভেরিয়েবল এর ভিতর যেকোনো ডাটা ইউজ করে করা যায় তবে পরবর্তিতে সেই ভেরিয়েবলকে Data কে কোনো ধরনের ম্যানুপুলেটেড করার জন্য ভেরিয়েবল টাইপ বলে দিতে হয়

```
let name: unknown = "abir";
console.log(name.toUpperCase()); //error

if(typeof(name)==="string"){
    console.log(name.toUpperCase());
}
```

- never মুলত এমন ডাটা টাইপ যেটাকে অসম্ভব বলা হয় অর্থাৎ এই ডাটা টাইপকে এমন যায়গায় ব্যবহার করা হয় যেখানে কোনো ভ্যালু আসবেই না এমন

## What is the use of enums in TypeScript? Provide an example of a numeric and string enum.

enum হল একধরনের ক্লাস যার মাধ্যমে এক বা একধিক কাস্টম ডাটা টাইপ সেট করা যায় যা আসলে টাইপস্ক্রিপ্ট এ এবেলাবেল নেই

```
enum Role {
  Admin  = "ADMIN",
  User   = "USER",
  Guest  = "GUEST"
}

const myRole: Role = Role.Admin;
console.log(myRole);
```
