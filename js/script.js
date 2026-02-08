/* 1. TAB VIEW */
function openTab(tabName) {
    document.querySelectorAll(".tab-content")
        .forEach(c => c.style.display = "none");
    document.getElementById(tabName).style.display = "block";
}

/* 2. ACCORDION */
function toggleAccordion(id) {
    const content = document.getElementById(id);
    content.classList.toggle("active");
    content.style.maxHeight = content.classList.contains("active")
        ? content.scrollHeight + "px"
        : "0";
}

/* 3. PASSWORD CHECK */
const form = document.getElementById("reg-form");
if (form) {
    form.addEventListener("submit", function(e) {
        const p1 = document.getElementById("pass1").value;
        const p2 = document.getElementById("pass2").value;

        if (p1 !== p2) {
            e.preventDefault();
            document.getElementById("error-msg").textContent =
                "Mật khẩu không khớp!";
        } else {
            document.getElementById("error-msg").textContent = "";
            alert("Đăng ký thành công!");
        }
    });
}

/* 4. PARALLAX */
window.addEventListener("scroll", function() {
    const parallax = document.getElementById("parallax-bg");
    if (!parallax) return;

    const scrolled = window.scrollY;
    parallax.style.transform =
        "translateY(" + scrolled * 0.5 + "px)";
});

/* 5. BMI */
function calculateBMI() {
    const weight = parseFloat(document.getElementById("weight").value);
    const height = parseFloat(document.getElementById("height").value);

    if (weight <= 0 || height <= 0) {
        document.getElementById("bmi-result").textContent =
            "Vui lòng nhập số hợp lệ";
        return;
    }

    const bmi = (weight / (height * height)).toFixed(2);
    let status = "";

    if (bmi < 18.5) status = "Gầy";
    else if (bmi < 25) status = "Bình thường";
    else if (bmi < 30) status = "Thừa cân";
    else status = "Béo phì";

    document.getElementById("bmi-result").textContent =
        `BMI = ${bmi} → ${status}`;
}

/* TAB mặc định */
openTab("tab1");
