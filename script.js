document.addEventListener("DOMContentLoaded", function () {
  emailjs.init("mLaI7QQMtVOr57dpk"); // ضع هنا User ID من EmailJS

  const form = document.getElementById("visitForm");

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    const formData = new FormData(form);
    const data = {};
    formData.forEach((value, key) => (data[key] = value));

  
    // جمع بيانات المواضيع من النموذج
    const topics = formData.getAll("topics[]");
    const summaries = formData.getAll("topicSummaries[]");
    const plans = formData.getAll("topicPlans[]");
    
const attachmentLinks = data.attachmentLinks || "";

    // بناء جدول المواضيع
    let topicsHTML = "";
    for (let i = 0; i < topics.length; i++) {
      topicsHTML += `
    <tr>
      <td style="background-color:#f9f9f9;"><strong>الموضوع ${
        i + 1
      }</strong></td>
      <td>${topics[i]}</td>
    </tr>
    <tr>
      <td><strong>الملخص</strong></td>
      <td>${summaries[i]}</td>
    </tr>
    <tr>
      <td><strong>خطة العمل</strong></td>
      <td>
        <ul style="padding-right:20px; margin:0;">
          ${plans[i]
            .split("\n")
            .filter((p) => p.trim() !== "")
            .map((p) => `<li>${p}</li>`)
            .join("")}
        </ul>
      </td>
    </tr>
  `;
    }

    // قالب البريد الكامل

    const emailTemplate = `

           
<table width="100%" cellpadding="0" cellspacing="0" style="background-color:#e6f0fa; font-family: 'Cairo', Arial, sans-serif; padding: 30px 0;" dir="rtl">
  <tr>
    <td align="center">
      <table width="650" cellpadding="0" cellspacing="0" style="background:#fff; border-radius:8px; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border: 1px solid #b3c7f9; overflow: hidden;">
        <!-- رأس القالب -->
        <tr style="background: #4a90e2;">
          <td style="padding: 20px; text-align: center; color: #fff; font-weight: 700; font-size: 24px;">
           تقرير استمارة زيارة 
          </td>
        </tr>

        <!-- القسم الأول: معلومات الشركة -->
     <!-- القسم الأول: معلومات الشركة -->
<tr>
  <td style="padding: 20px 30px;">
    <h2 style="color: #4a90e2; border-bottom: 3px solid #4a90e2; padding-bottom: 8px; margin-bottom: 15px; font-weight: 700;">معلومات الشركة</h2>
    <table width="100%" cellpadding="8" cellspacing="0" style="border-collapse: collapse; font-size: 16px; color: #333;">
      <tr style="background-color: #d9e6fc;">
        <td style="width: 200px; font-weight: 600; border: 1px solid #b3c7f9;">اسم الشركة:</td>
        <td style="border: 1px solid #b3c7f9;">${data.company}</td>
      </tr>
      <tr>
        <td style="font-weight: 600; border: 1px solid #b3c7f9;">اسم الشخص المعني:</td>
        <td style="border: 1px solid #b3c7f9;">${data.person}</td>
      </tr>
      <tr style="background-color: #d9e6fc;">
        <td style="font-weight: 600; border: 1px solid #b3c7f9;">البريد الإلكتروني:</td>
        <td style="border: 1px solid #b3c7f9;">${data.personEmail}</td>
      </tr>
      <tr>
        <td style="font-weight: 600; border: 1px solid #b3c7f9;">رقم الهاتف:</td>
        <td style="border: 1px solid #b3c7f9;">${data.phone}</td>
      </tr>
      <tr style="background-color: #d9e6fc;">
        <td style="font-weight: 600; border: 1px solid #b3c7f9;">تصنيف الشركة:</td>
        <td style="border: 1px solid #b3c7f9;">${data.category}</td>
      </tr>
      <tr>
        <td style="font-weight: 600; border: 1px solid #b3c7f9;">وظيفة الشخص المعني:</td>
        <td style="border: 1px solid #b3c7f9;">${data.personPosition}</td>
      </tr>
    </table>
  </td>
</tr>


        <!-- القسم الثاني: تفاصيل الزيارة -->
    <!-- القسم الثاني: تفاصيل الزيارة -->
<tr>
  <td style="padding: 20px 30px;">
    <h2 style="color: #4a90e2; border-bottom: 3px solid #4a90e2; padding-bottom: 8px; margin-bottom: 15px; font-weight: 700;">تفاصيل الزيارة</h2>
    <table width="100%" cellpadding="8" cellspacing="0" style="border-collapse: collapse; font-size: 16px; color: #333;">
      <tr style="background-color: #dff0ff;">
        <td style="width: 200px; font-weight: 600; border: 1px solid #b3c7f9;">رقم الزيارة:</td>
        <td style="border: 1px solid #b3c7f9;">${data.visitNumber}</td>
      </tr>
      
      <tr style="background-color: #dff0ff;">
        <td style="font-weight: 600; border: 1px solid #b3c7f9;"> التاريخ و الوقت:</td>
        <td style="border: 1px solid #b3c7f9;">${data.datetime}</td>
      </tr>
      <tr>
        <td style="font-weight: 600; border: 1px solid #b3c7f9;">نوع الزيارة:</td>
        <td style="border: 1px solid #b3c7f9;">${data.visitType}</td>
      </tr>
      <tr style="background-color: #dff0ff;">
        <td style="font-weight: 600; border: 1px solid #b3c7f9;">الهدف من الزيارة:</td>
        <td style="border: 1px solid #b3c7f9;">${data.goal}</td>
      </tr>
      <tr>
        <td style="font-weight: 600; border: 1px solid #b3c7f9;">ملاحظات عامة:</td>
        <td style="border: 1px solid #b3c7f9;">${data.plan}</td>
      </tr>
    </table>

     <!-- المواضيع (اختياري) -->
        <tr>
          <td style="padding: 20px 30px;">
            <h3 style="color: #4a90e2; border-bottom: 2px solid #4a90e2; padding-bottom: 8px; margin-bottom: 15px; font-weight: 700;">📚 المواضيع</h3>
            ${topics
              .map((topic, i) => {
                const planList = plans[i]
                  .split("\n")
                  .filter((p) => p.trim() !== "")
                  .map((p) => `<li>${p}</li>`)
                  .join("");

                return `
                  <table width="100%" cellpadding="10" cellspacing="0" style="border: 1px solid #b3c7f9; border-radius: 6px; margin-bottom: 20px; font-size: 15px; color: #333;">
                    <tr style="background-color: #f0f5fc;">
                      <td colspan="2" style="font-weight: 700; font-size: 17px; color: #4a90e2;">الموضوع ${i + 1}</td>
                    </tr>
                    <tr>
                      <td style="width: 140px; font-weight: 600; border-top: 1px solid #b3c7f9;">الاسم:</td>
                      <td style="border-top: 1px solid #b3c7f9;">${topic}</td>
                    </tr>
                    <tr style="background-color: #f9fbfe;">
                      <td style="font-weight: 600; border-top: 1px solid #b3c7f9;">الملخص:</td>
                      <td style="border-top: 1px solid #b3c7f9;">${summaries[i]}</td>
                    </tr>
                    <tr>
                      <td style="font-weight: 600; border-top: 1px solid #b3c7f9;">خطة العمل:</td>
                      <td style="border-top: 1px solid #b3c7f9;">
                        <ul style="margin: 0; padding-right: 18px; list-style-type: disc;">
                          ${planList}
                        </ul>
                      </td>
                    </tr>
                  </table>
                `;
              })
              .join("")}
          </td>
        </tr>

       
        <!-- القسم الثالث: معلومات المندوب والمرفقات -->
        <tr>
          <td style="padding: 20px 30px;">
            <h2 style="color: #4a90e2; border-bottom: 3px solid #4a90e2; padding-bottom: 8px; margin-bottom: 15px; font-weight: 700;">معلومات المندوب والمرفقات</h2>
            <table width="100%" cellpadding="8" cellspacing="0" style="border-collapse: collapse; font-size: 16px; color: #333;">
              <tr style="background-color: #d9e6fc;">
                <td style="width: 180px; font-weight: 600; border: 1px solid #b3c7f9;">اسم المندوب:</td>
                <td style="border: 1px solid #b3c7f9;">${data.representative}</td>
              </tr>
              
          <tr>
  <td style="font-weight: 600; border: 1px solid #b3c7f9; width: 180px;">روابط المرفقات:</td>
  <td style="border: 1px solid #b3c7f9; color: #4a90e2;">
    ${attachmentLinks
      .split("\n")
      .filter(link => link.trim() !== "")
      .map(link => `<div><a href="${link.trim()}" target="_blank" style="color:#4a90e2; text-decoration:none;">📎 ${link.trim()}</a></div>`)
      .join("") || "لا توجد مرفقات"}
  </td>
</tr>

            </table>
          </td>
        </tr>

      

        <!-- تذييل القالب -->
        <tr>
          <td style="background-color: #d9e6fc; text-align: center; color: #555; font-size: 13px; padding: 15px 30px;">
            تم إرسال التقرير بواسطة <strong>${data.representative}</strong> بتاريخ ${new Date().toLocaleString("ar-EG")}
          </td>
        </tr>
      </table>
    </td>
  </tr>
</table>

`;

    // إرسال الإيميل عبر EmailJS
    emailjs
      .send("service_dhy8c1d", "template_xm4dqd9", {
        message_html: emailTemplate,
      })
      .then(
        () => {
          saveFormLocally(formData);
          document.getElementById("statusMsg").textContent =
            "✅ تم إرسال الاستمارة بنجاح!";
          form.reset();
          // تفريغ المواضيع المضافة ديناميكيًا (إن وجدت)
          document.getElementById("topicsContainer").innerHTML = "";
        },
        (error) => {
          document.getElementById("statusMsg").textContent =
            "❌ حدث خطأ أثناء الإرسال!";
          console.error(error);
        }
      );
  });
});

// 

function downloadAsPDF(id, filename) {
  const original = document.getElementById(id);

  // إنشاء نسخة نظيفة من العنصر بدون أزرار
  const clone = original.cloneNode(true);

  // حذف جميع الأزرار من النسخة
  const buttons = clone.querySelectorAll("button");
  buttons.forEach((btn) => btn.remove());
  // حذف كل الأزرار أو الروابط غير المرغوبة بوضوح أكبر
const unwanted = clone.querySelectorAll(".btn, .btn-danger, .btn-pdf, .delete-button, .pdf-button");
unwanted.forEach(el => el.remove());


  // يمكنك حذف عناصر أخرى (مثل روابط أو أشياء غير مرغوبة)
  const anchors = clone.querySelectorAll("a");
  anchors.forEach((a) => a.remove());

  // إنشاء حاوية للطباعة
  const printable = document.createElement("div");
  printable.style.direction = "rtl";
  printable.style.fontFamily = "Cairo, sans-serif";
  printable.style.fontSize = "16px";
  printable.style.lineHeight = "1.8";
  printable.style.color = "#000";
  printable.style.padding = "20px";
  printable.style.border = "1px solid #ccc";
  printable.style.backgroundColor = "#fff";

  // إضافة رأس التقرير
  const header = document.createElement("div");
  header.style.textAlign = "center";
  header.style.marginBottom = "20px";

  const title = document.createElement("h2");
  title.textContent = "تقرير زيارة العميل";
  title.style.color = "#007bff";

  const date = document.createElement("p");
  date.textContent = `تاريخ التصدير: ${new Date().toLocaleDateString("ar-EG")}`;
  date.style.fontSize = "14px";
  date.style.color = "#555";

  header.appendChild(title);
  header.appendChild(date);
  printable.appendChild(header);

  // إدراج المحتوى المنسوخ بدون الأزرار
  printable.appendChild(clone);

  // توليد PDF
  html2pdf()
    .set({
      margin: 0.5,
      filename: `${filename}-visit.pdf`,
      image: { type: "jpeg", quality: 0.98 },
      html2canvas: { scale: 2 },
      jsPDF: { unit: "in", format: "a4", orientation: "portrait" },
    })
    .from(printable)
    .save();
}


// 🧠 حفظ البيانات في Local Storage مع المواضيع
function saveFormLocally(formData) {
  const savedForms = JSON.parse(localStorage.getItem("visits") || "[]");

  const entry = {};
  formData.forEach((value, key) => {
    entry[key] = value;
  });

  // إضافة المواضيع كمصفوفات
  entry.topics = formData.getAll("topics[]");
  entry.topicSummaries = formData.getAll("topicSummaries[]");
  entry.topicPlans = formData.getAll("topicPlans[]");

  savedForms.push(entry);
  localStorage.setItem("visits", JSON.stringify(savedForms));
}

// إضافة موضوع ديناميكي
function addTopic() {
  const container = document.getElementById("topicsContainer");

  const topicCard = document.createElement("div");
  topicCard.className =
    "border p-3 rounded-3 bg-body-secondary position-relative mb-3";

  // زر حذف
  const removeBtn = document.createElement("button");
  removeBtn.type = "button";
  removeBtn.className = "btn-close position-absolute top-0 end-0 m-2";
  removeBtn.setAttribute("aria-label", "حذف");
  removeBtn.onclick = function () {
    topicCard.remove();
  };

  // حقل اسم الموضوع
  const topicName = document.createElement("input");
  topicName.type = "text";
  topicName.name = "topics[]";
  topicName.className = "form-control mb-3";
  topicName.placeholder = "اسم الموضوع";

  // حقل ملخص الموضوع
  const topicSummary = document.createElement("textarea");
  topicSummary.name = "topicSummaries[]";
  topicSummary.className = "form-control mb-3";
  topicSummary.rows = 2;
  topicSummary.placeholder = "ملخص الموضوع";

  // حقل خطة العمل
  const topicPlan = document.createElement("textarea");
  topicPlan.name = "topicPlans[]";
  topicPlan.className = "form-control";
  topicPlan.rows = 2;
  topicPlan.placeholder = "خطة العمل";

  topicCard.appendChild(removeBtn);
  topicCard.appendChild(topicName);
  topicCard.appendChild(topicSummary);
  topicCard.appendChild(topicPlan);

  container.appendChild(topicCard);
}
