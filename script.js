let images = [
    "صور/image (1).jpeg",
    "صور/image (2).jpeg",
    "صور/image (3).jpeg",
    "صور/image (4).jpeg",
    "صور/image (5).jpeg"
];

let texts = [
    "لول إنسانة ذكية وبتتعلم بسرعة 🚀",
    "البرمجة مش صعبة… محتاجة صبر بس ✨",
    "كل كود جديد هو خطوة لقدّام 💻",
    "خدمة اجتماعية + برمجة = تأثير حقيقي 🌍",
    "كملي… إنتي قادرة 💙"
];

let imgIndex = 0;
let textIndex = 0;

const sliderImage = document.getElementById("sliderImage");
const changingText = document.getElementById("changingText");

setInterval(() => {
    imgIndex = (imgIndex + 1) % images.length;
    sliderImage.src = images[imgIndex];
}, 4000);

setInterval(() => {
    changingText.textContent = texts[textIndex];
    textIndex = (textIndex + 1) % texts.length;
}, 3000);
