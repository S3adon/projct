// بيانات المنتجات - الكمية تبدأ من صفر
let products = [ // مصفوفة بيانات المنتجات
  { name: "سماعة بلوتوث", price: 450, image: "assets/images/headphones.svg", qty: 0 },
  { name: "ماوس لاسلكي", price: 250, image: "assets/images/mouse.svg", qty: 0 },
  { name: "ساعة يد", price: 600, image: "assets/images/watch.svg", qty: 0 },
  { name: "رواية عربية", price: 120, image: "assets/images/book.svg", qty: 0 },
  { name: "كاميرا رقمية", price: 3500, image: "assets/images/camera.svg", qty: 0 },
  { name: "حقيبة ظهر", price: 380, image: "assets/images/backpack.svg", qty: 0 },
  { name: "نظارة شمس", price: 290, image: "assets/images/sunglasses.svg", qty: 0 },
  { name: "كيبورد ميكانيكال", price: 800, image: "assets/images/keyboard.svg", qty: 0 }
];

let cart = []; // مصفوفة المنتجات المضافة للسلة
let editingProduct = null; // المنتج الجاري تعديله، أو null أثناء الإضافة

// عناصر الفورم والصفحة
let form = document.getElementById("productForm"); // فورم إضافة وتعديل المنتج
let nameInput = document.getElementById("name"); // خانة اسم المنتج
let priceInput = document.getElementById("price"); // خانة سعر المنتج
let imageFile = document.getElementById("imageFile"); // حقل اختيار صورة المنتج
let saveBtn = document.getElementById("saveBtn"); // زر الحفظ والإضافة
let search = document.getElementById("search"); // خانة البحث
let productsList = document.getElementById("productsList"); // مكان عرض المنتجات
let cartList = document.getElementById("cartList"); // مكان عرض السلة
let total = document.getElementById("total"); // مكان عرض الإجمالي
let themeBtn = document.getElementById("themeBtn"); // زر تبديل الوضع

// عرض اسم المنتج كنص عادي حتى لو فيه رموز HTML
function safeName(name) {
  let span = document.createElement("span"); // عنصر مؤقت لحماية النص
  span.textContent = name; // جعله نصًا عاديًا وليس HTML
  return span.innerHTML; // إرجاع الاسم بشكل آمن للعرض
}

// عرض المنتجات والبحث
function showProducts() {
  let html = ""; // تجميع كود HTML للمنتجات

  for (let i = 0; i < products.length; i++) {
    let p = products[i]; // جلب المنتج الحالي

    if (p.name.includes(search.value)) { // عرض المنتج عند مطابقة البحث
      let image = ""; // الصورة فارغة افتراضيًا
      if (p.image != "") { // التحقق من وجود صورة
        image = `<img src="${p.image}">`; // تجهيز كود عرض الصورة
      }

      html += `
        <div class="box card">
          ${image}
          <h3>${safeName(p.name)}</h3>
          <p class="price">${p.price} ج.م</p>
          <button onclick="addToCart(${i})">أضف للسلة</button>
          <div class="row">
            <button class="gray" onclick="editProduct(${i})">تعديل</button>
            <button class="red" onclick="deleteProduct(${i})">حذف</button>
          </div>
        </div>
      `;
    }
  }

  productsList.innerHTML = html; // تحديث عرض قائمة المنتجات
}

// إضافة المنتج أو تعديل بياناته
function saveProduct(event) {
  event.preventDefault(); // منع إعادة تحميل الصفحة عند الحفظ

  let image = ""; // تخزين رابط الصورة المختارة
  if (imageFile.files.length > 0) { // التأكد من اختيار صورة
    image = URL.createObjectURL(imageFile.files[0]); // إنشاء رابط مؤقت للصورة
  }

  if (editingProduct == null) { // لا يوجد تعديل، إذن نضيف منتجًا
    products.push({
      name: nameInput.value, // قراءة اسم المنتج
      price: Number(priceInput.value), // تحويل السعر إلى رقم
      image: image, // حفظ رابط الصورة
      qty: 0 // جعل الكمية الابتدائية صفرًا
    });
  } else { // يوجد منتج قيد التعديل
    // نفس المنتج موجود في السلة، فبيتم تعديله هناك تلقائيا
    editingProduct.name = nameInput.value; // تحديث اسم المنتج
    editingProduct.price = Number(priceInput.value); // تحديث سعر المنتج

    if (image != "") { // تحديث الصورة عند اختيار واحدة جديدة
      editingProduct.image = image;
    }
  }

  resetForm(); // إرجاع الفورم لوضع الإضافة
  showProducts(); // تحديث المنتجات
  showCart(); // تحديث السلة
}

// تجهيز الفورم للتعديل
function editProduct(index) {
  resetForm(); // مسح أي تعديل سابق
  editingProduct = products[index]; // تحديد المنتج المراد تعديله
  nameInput.value = editingProduct.name; // ملء خانة الاسم
  priceInput.value = editingProduct.price; // ملء خانة السعر
  saveBtn.textContent = "حفظ التعديل"; // تغيير نص زر الحفظ
  window.scrollTo(0, 0); // الانتقال إلى أعلى الصفحة للفورم
}

// إرجاع الفورم لوضع الإضافة
function resetForm() {
  form.reset(); // مسح قيم الفورم
  editingProduct = null; // الخروج من وضع التعديل
  saveBtn.textContent = "إضافة"; // إعادة نص الزر لوضع الإضافة
}

// حذف المنتج من المتجر والسلة
function deleteProduct(index) {
  if (confirm("متأكد إنك عايز تمسح المنتج؟")) { // طلب تأكيد الحذف
    let product = products[index]; // جلب المنتج المراد حذفه
    let cartIndex = cart.indexOf(product); // البحث عنه في السلة

    if (cartIndex != -1) { // المنتج موجود في السلة
      cart.splice(cartIndex, 1); // إزالة المنتج من السلة
    }

    if (editingProduct == product) { // حذف المنتج الجاري تعديله
      resetForm(); // إرجاع الفورم للوضع الطبيعي
    }

    products.splice(index, 1); // حذف المنتج من المتجر
    showProducts(); // تحديث المنتجات
    showCart(); // تحديث السلة
  }
}

// إضافة للسلة
function addToCart(index) {
  let product = products[index]; // جلب المنتج المختار

  if (product.qty == 0) { // لم يسبق إضافة المنتج للسلة
    cart.push(product); // إضافته إلى السلة
  }

  product.qty++; // زيادة الكمية بمقدار واحد
  showCart(); // تحديث السلة والإجمالي
}

// عرض السلة وحساب إجمالي الأسعار
function showCart() {
  let html = ""; // تجميع كود عناصر السلة
  let sum = 0; // متغير حساب إجمالي السعر

  for (let i = 0; i < cart.length; i++) {
    let p = cart[i]; // جلب المنتج الحالي في السلة
    sum += p.price * p.qty; // إضافة سعره × الكمية للإجمالي

    html += `
      <div class="cart-row">
        <span>${safeName(p.name)}<br>${p.price} ج.م</span>
        <span>
          <button onclick="changeQty(${i}, -1)">-</button>
          ${p.qty}
          <button onclick="changeQty(${i}, 1)">+</button>
        </span>
      </div>
    `;
  }

  if (cart.length == 0) { // التحقق من أن السلة فارغة
    html = "<p>السلة فاضية</p>"; // عرض رسالة السلة الفاضية
  }

  cartList.innerHTML = html; // عرض عناصر السلة
  total.textContent = sum; // عرض الإجمالي النهائي
}

// زيادة أو تقليل الكمية
function changeQty(index, change) {
  cart[index].qty += change; // زيادة الكمية بمقدار 1 أو خفضها بمقدار 1

  if (cart[index].qty == 0) { // وصلت الكمية إلى الصفر
    cart.splice(index, 1); // إزالة المنتج من السلة
  }

  showCart(); // تحديث عرض السلة والإجمالي
}

// إفراغ السلة
function clearCart() {
  for (let i = 0; i < cart.length; i++) {
    cart[i].qty = 0; // تصفير كمية كل منتج
  }

  cart = []; // تفريغ مصفوفة السلة
  showCart(); // تحديث واجهة السلة
}

// تغيير الوضع الليلي والنهاري
function toggleTheme() {
  document.body.classList.toggle("dark"); // تبديل كلاس الوضع الليلي في جسم الصفحة

  if (document.body.classList.contains("dark")) { // التحقق من تفعيل الوضع الليلي
    themeBtn.textContent = "☀️ الوضع النهاري"; // عرض زر الرجوع للوضع النهاري
  } else { // إذا كان الوضع الليلي غير مفعل
    themeBtn.textContent = "🌙 الوضع الليلي"; // عرض زر تفعيل الوضع الليلي
  }
}

// عرض البيانات عند فتح الصفحة
showProducts(); // عرض المنتجات عند فتح الصفحة
showCart(); // عرض السلة عند فتح الصفحة
