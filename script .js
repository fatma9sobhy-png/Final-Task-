// رسالة الترحيب
function sayHello() {
    alert("مرحباً دكتورتنا الفاضلة، أهلاً وسهلاً بحضرتك في صفحة البحث");
}

// التعريف بالبحث
function showInfo() {
    document.getElementById("result").innerText =
    "هذا البحث يتحدث عن الذكاء الاصطناعي وتقنياته واستخداماته ودوره في مساعدة المطورين.";
}

// تغيير لون الخلفية
function changeBackground() {
    if (document.body.style.backgroundColor === "white") {
        document.body.style.backgroundColor = "#101827";
        document.body.style.color = "white";
    } else {
        document.body.style.backgroundColor = "white";
        document.body.style.color = "#101827";
    }
}
