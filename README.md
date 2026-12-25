# 🏥 نظام إدارة العيادات | Clinic Management System

نظام ويب متكامل لإدارة العيادات الطبية، يساعد الأطباء على إدارة بيانات المرضى والزيارات الطبية والتشخيصات والروشتات من خلال واجهة استخدام سهلة ومنظمة.

تم تطوير المشروع باستخدام **ASP.NET Core Web API** للـ Backend و **React + TypeScript** للـ Frontend، مع استخدام **SQL Server** لإدارة قاعدة البيانات.

---

## 📸 صور من المشروع | Screenshots

### 1. تسجيل الدخول | Login Page

![Login Page](Screenshots/login.png)

### 2. لوحة التحكم | Dashboard

![Dashboard](Screenshots/dashboard.png)

### 3. تسجيل زيارة طبية | New Visit

![New Visit](Screenshots/new-visit.png)

### 4. سجل الزيارات الطبية | Visit History

![Visit History](Screenshots/visit-history.png)

### 5. تفاصيل الزيارة والروشتة | Visit Details

![Visit Details](Screenshots/visit-details.png)

---

## ✨ المميزات الرئيسية | Features

- تسجيل دخول آمن للأطباء باستخدام JWT Authentication.
- لوحة تحكم تعرض إحصائيات الزيارات والمرضى والروشتات.
- تسجيل بيانات المرضى والزيارات الطبية.
- إضافة أكثر من دواء داخل الروشتة الطبية الواحدة.
- عرض سجل الزيارات الطبية.
- البحث باستخدام اسم المريض أو التشخيص أو الشكوى.
- عرض التفاصيل الكاملة لكل زيارة طبية.
- طباعة تفاصيل الزيارة والروشتة الطبية.
- حماية الصفحات من الوصول غير المصرح به.
- ضمان وصول كل طبيب إلى سجلات زياراته فقط.
- واجهة استخدام متجاوبة مع أجهزة الكمبيوتر والهواتف.

---

## 🛠️ التقنيات المستخدمة | Technologies

### Backend
- C#
- ASP.NET Core Web API
- Entity Framework Core
- SQL Server
- JWT Authentication
- ASP.NET Core PasswordHasher

### Frontend
- React
- TypeScript
- Vite
- React Router
- Lucide React
- CSS

### Database
- Microsoft SQL Server
- Database First Approach
- Primary Keys & Foreign Keys
- Database Relationships
- Indexes & Constraints

---

## 📂 هيكل المشروع | Project Structure

```text
ClinicManagement/
│
├── Backend/
│   ├── ClinicManagement.API/
│   │   ├── Controllers/
│   │   ├── DTOs/
│   │   ├── Data/
│   │   └── Program.cs
│   │
│   ├── ClinicManagement.Infrastructure/
│   │   ├── Context/
│   │   └── Entities/
│   │
│   └── ClinicManagement.slnx
│
├── Frontend/
│   └── ClinicManagement/
│       ├── public/
│       ├── src/
│       │   ├── components/
│       │   ├── pages/
│       │   ├── services/
│       │   └── App.tsx
│       └── package.json
│
├── Database/
│   └── ClinicManagementDB.sql
│
├── Screenshots/
│   ├── login.png
│   ├── dashboard.png
│   ├── new-visit.png
│   ├── visit-history.png
│   └── visit-details.png
│
└── README.md
```

---

## ⚙️ متطلبات التشغيل | Prerequisites

قبل تشغيل المشروع، تأكد من تثبيت:

- .NET SDK المتوافق مع إصدار المشروع.
- Microsoft SQL Server.
- SQL Server Management Studio (SSMS).
- Node.js.
- npm.
- Visual Studio أو Visual Studio Code.

---

## 🗄️ إعداد قاعدة البيانات | Database Setup

1. افتح SQL Server Management Studio.
2. افتح الملف:

   `Database/ClinicManagementDB.sql`

3. نفّذ SQL Script لإنشاء قاعدة البيانات.
4. تأكد من إنشاء الجداول التالية:

| اسم الجدول | الوصف |
|---|---|
| Doctors | بيانات الأطباء |
| Patients | بيانات المرضى |
| MedicalVisits | الزيارات الطبية |
| PrescriptionItems | الأدوية والروشتات |

يتضمن السكربت العلاقات بين الجداول والمفاتيح الأساسية والخارجية والفهارس والقيود.

---

## 🔧 تشغيل Backend | Backend Setup

### 1. إعداد الاتصال بقاعدة البيانات

افتح الملف:

`Backend/ClinicManagement.API/appsettings.json`

أضف Connection String الخاص بجهازك باستخدام User Secrets أو Environment Variables.

مثال لاتصال محلي باستخدام Windows Authentication:

```json
{
  "ConnectionStrings": {
    "DefaultConnection": "Server=YOUR_SERVER_NAME;Database=ClinicManagementDB;Trusted_Connection=True;TrustServerCertificate=True;"
  }
}
```

### 2. إعداد JWT

يجب توفير إعدادات JWT التالية محليًا:

- Key
- Issuer
- Audience
- DurationInMinutes

استخدم مفتاحًا سريًا قويًا، ولا ترفعه إلى GitHub.

### 3. تشغيل Backend

افتح Terminal داخل مجلد:

`Backend/ClinicManagement.API`

نفّذ:

```bash
dotnet restore
dotnet build
dotnet run
```

يعمل Backend على:

```text
https://localhost:7062
```

### 4. Swagger

يمكن الوصول إلى Swagger من خلال:

```text
https://localhost:7062/swagger
```

---

## 💻 تشغيل Frontend | Frontend Setup

افتح Terminal داخل مجلد:

`Frontend/ClinicManagement`

### 1. تثبيت Dependencies

```bash
npm install
```

### 2. تشغيل المشروع

```bash
npm run dev
```

يعمل Frontend على:

```text
http://localhost:5173
```

---

## 🔐 المصادقة والصلاحيات | Authentication & Authorization

يعتمد النظام على JWT Authentication لتأمين الوصول إلى واجهات API.

- يجب تسجيل الدخول قبل الوصول إلى الصفحات المحمية.
- يتم تخزين كلمات المرور باستخدام Password Hashing.
- تتطلب واجهات الزيارات الطبية وجود JWT Token صالح.
- يتم ربط كل زيارة بالطبيب الذي قام بتسجيلها.
- لا يمكن للطبيب الوصول إلى الزيارات الخاصة بأطباء آخرين.

---

## 🔗 واجهات API الرئيسية | API Endpoints

| HTTP Method | API Endpoint | الوصف |
|---|---|---|
| POST | `/api/Auth/login` | تسجيل دخول الطبيب |
| GET | `/api/Visits` | عرض الزيارات الطبية للطبيب |
| GET | `/api/Visits/{id}` | عرض تفاصيل زيارة محددة |
| POST | `/api/Visits` | إنشاء زيارة طبية جديدة |

جميع واجهات الزيارات تتطلب تسجيل الدخول باستخدام JWT.

---

## 🧪 بيانات تسجيل الدخول التجريبية | Test Credentials

في بيئة التطوير، يقوم Doctor Seeder بإنشاء حساب تجريبي تلقائيًا إذا لم يوجد أي طبيب في قاعدة البيانات، وفقًا لإعدادات المشروع.

```text
Username: doctor
Password: Doctor@123
```

**تنبيه:** بيانات الدخول مخصصة للاختبار المحلي فقط، ويجب تغييرها أو تعطيلها قبل استخدام النظام في بيئة الإنتاج.

---

## 🔒 الأمان | Security

- حماية واجهات API باستخدام JWT.
- تخزين كلمات المرور باستخدام Hashing.
- التحقق من صلاحيات المستخدم.
- عزل سجلات الزيارات حسب الطبيب.
- عدم رفع المفاتيح السرية أو بيانات الاتصال الحقيقية إلى GitHub.

---

## 👨‍💻 المطور | Developer

**Hatem Mostafa Mohamed Abdel Hakim**

Full-Stack .NET Developer

**Technologies:**

C# | ASP.NET Core | SQL Server | Entity Framework Core | React | TypeScript

---