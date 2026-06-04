

// 2. رسالة ترحيبية حسب وقت الزيارة
function checkTime() {
    const hour = new Date().getHours();
    if (hour < 12) {
        console.log("صباح الخير! استمتع بعروض الصباح في لولو.");
    } else {
        console.log("مساء الخير! تسوق ممتع في لولو.");
    }
}

// 3. تبديل قائمة الهامبرغر للجوال
function toggleMenu() {
    const navLinks = document.getElementById("navLinks");
    navLinks.classList.toggle("active");
}

// 4. عرض اسم المصممة عند النقر على الزر
function showDesigner() {
    document.getElementById("designerName").style.display = "block";
}

// وظيفة لفتح وإغلاق صندوق المحادثة
function toggleChat() {
    const chatBox = document.getElementById("chat-box");
    chatBox.style.display = chatBox.style.display === "none" ? "block" : "none";
}

// وظيفة المحاكاة الذكية للردود
function askAI() {
    const input = document.getElementById("user-input").value;
    const chatContent = document.getElementById("chat-content");
    
    if (input.trim() === "") return;

    // إضافة سؤال المستخدم للمحادثة
    chatContent.innerHTML += <p><b>انت:</b> ${input}</p>;
    
    // منطق الرد الذكي البسيط
    let response = "عذراً، أنا أتعلم حالياً. هل تقصدين الاستفسار عن عروضنا؟";
    
    if (input.includes("عرض") || input.includes("عروض")) {
        response = "لدينا عروض مذهلة اليوم على المنتجات الؤلؤ ! تفحصي قسم المنتجات.";
    } else if (input.includes("مرحباً") || input.includes("هلا")) {
        response = "أهلاً بكِ في لولو السعودية! أنا مساعدك الذكي، كيف أخدمك؟";
    } else if (input.includes("تصميم") || input.includes("شعار")) {
        response = "هذا الموقع صممه فريق لولو السعودية باستخدام تقنيات حديثة.";
    }

    // إضافة رد الذكاء الاصطناعي بعد ثانية واحدة (للمحاكاة)
    setTimeout(() => {
        chatContent.innerHTML += <p style="color: green;"><b>المساعد:</b> ${response}</p>;
        chatContent.scrollTop = chatContent.scrollHeight; // النزول لآخر رسالة
    }, 1000);

    document.getElementById("user-input").value = ""; // مسح الخانة بعد الإرسال
}
// فتح وإغلاق المحادثة
function toggleChat() {
    const chatBox = document.getElementById("chat-box");
    chatBox.style.display = chatBox.style.display === "none" ? "block" : "none";
}

// برمجة الرد التفاعلي
function askAI() {
    const input = document.getElementById("user-input");
    const content = document.getElementById("chat-content");
    
    if (input.value.trim() !== "") {
        content.innerHTML += <p><b>انت:</b> ${input.value}</p>;
        
        // رد آلي بسيط
        setTimeout(() => {
            content.innerHTML += <p style="color: green;"><b>المساعد:</b> أهلاً بك! جاري البحث عن طلبك في لولو السعودية.</p>;
            content.scrollTop = content.scrollHeight;
        }, 800);
        
        input.value = "";
    }
}
