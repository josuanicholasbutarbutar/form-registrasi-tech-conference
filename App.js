import React, { useState, useEffect } from "react";
import { useForm } from "react-hook-form";

export default function TechConferenceForm() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const [isSubmitted, setIsSubmitted] = useState(false);

  // ✅ Fungsi validasi kustom password
  const validatePassword = (value) => {
    const minLength = value.length >= 8;
    const hasNumber = /\d/.test(value);
    const hasSymbol = /[!@#$%^&*]/.test(value);
    return minLength && hasNumber && hasSymbol;
  };

  // ✅ Fungsi submit
  const onSubmit = (data) => {
    console.log("Data Registrasi:", data);
    setIsSubmitted(true);
  };

  // ✅ Reset pesan sukses setelah 3 detik
  useEffect(() => {
    if (isSubmitted) {
      const timer = setTimeout(() => setIsSubmitted(false), 3000);
      return () => clearTimeout(timer);
    }
  }, [isSubmitted]);

  return (
    <div className="max-w-lg mx-auto mt-10 p-6 border rounded-2xl shadow-lg bg-white">
      <h2 className="text-2xl font-bold mb-4 text-center text-blue-700">
        Formulir Registrasi Tech Conference
      </h2>

      {isSubmitted && (
        <p className="text-green-600 font-semibold mb-4 text-center">
          Registrasi Berhasil, {/** tampilkan nama lengkap */}
          {/** untuk mengakses data nama, gunakan trigger via state atau watch */}
          {/* karena tidak boleh pakai useState untuk input, tampilkan pesan umum */}
          Registrasi Berhasil!
        </p>
      )}

      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        {/* 1️⃣ Nama Lengkap */}
        <div className="mb-4">
          <label className="block font-medium">Nama Lengkap</label>
          <input
            type="text"
            {...register("fullName", { required: "Nama lengkap wajib diisi" })}
            className="w-full border p-2 rounded"
          />
          {errors.fullName && (
            <p className="text-red-600 text-sm">{errors.fullName.message}</p>
          )}
        </div>

        {/* 2️⃣ Username */}
        <div className="mb-4">
          <label className="block font-medium">Username</label>
          <input
            type="text"
            {...register("username", {
              required: "Username wajib diisi",
              minLength: {
                value: 6,
                message: "Username minimal 6 karakter",
              },
              maxLength: {
                value: 20,
                message: "Username maksimal 20 karakter",
              },
            })}
            className="w-full border p-2 rounded"
          />
          {errors.username && (
            <p className="text-red-600 text-sm">{errors.username.message}</p>
          )}
        </div>

        {/* 3️⃣ Email */}
        <div className="mb-4">
          <label className="block font-medium">Email</label>
          <input
            type="email"
            {...register("email", {
              required: "Email wajib diisi",
              pattern: {
                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                message: "Format email tidak valid",
              },
            })}
            className="w-full border p-2 rounded"
          />
          {errors.email && (
            <p className="text-red-600 text-sm">{errors.email.message}</p>
          )}
        </div>

        {/* 4️⃣ Password */}
        <div className="mb-4">
          <label className="block font-medium">Password</label>
          <input
            type="password"
            {...register("password", {
              required: "Password wajib diisi",
              validate: (value) =>
                validatePassword(value) ||
                "Password harus 8+ karakter, mengandung angka & simbol",
            })}
            className="w-full border p-2 rounded"
          />
          {errors.password && (
            <p className="text-red-600 text-sm">{errors.password.message}</p>
          )}
        </div>

        {/* 5️⃣ Umur */}
        <div className="mb-4">
          <label className="block font-medium">Umur</label>
          <input
            type="number"
            {...register("age", {
              required: "Peserta harus berusia antara 18 dan 100 tahun",
              min: {
                value: 18,
                message: "Peserta harus berusia antara 18 dan 100 tahun",
              },
              max: {
                value: 100,
                message: "Peserta harus berusia antara 18 dan 100 tahun",
              },
            })}
            className="w-full border p-2 rounded"
          />
          {errors.age && (
            <p className="text-red-600 text-sm">{errors.age.message}</p>
          )}
        </div>

        {/* 6️⃣ Tipe Tiket */}
        <div className="mb-4">
          <label className="block font-medium">Tipe Tiket</label>
          <select
            {...register("ticketType", {
              required: "Anda harus memilih tipe tiket",
            })}
            className="w-full border p-2 rounded"
          >
            <option value="">-- Pilih Tipe Tiket --</option>
            <option value="General Access">General Access</option>
            <option value="VIP">VIP</option>
            <option value="Student">Student</option>
          </select>
          {errors.ticketType && (
            <p className="text-red-600 text-sm">{errors.ticketType.message}</p>
          )}
        </div>

        {/* 7️⃣ Situs Web Pribadi */}
        <div className="mb-4">
          <label className="block font-medium">
            Situs Web Pribadi (Opsional)
          </label>
          <input
            type="url"
            {...register("websiteUrl", {
              pattern: {
                value: /^https?:\/\/[^\s$.?#].[^\s]*$/,
                message: "Format URL tidak valid",
              },
            })}
            className="w-full border p-2 rounded"
          />
          {errors.websiteUrl && (
            <p className="text-red-600 text-sm">{errors.websiteUrl.message}</p>
          )}
        </div>

        {/* 8️⃣ Persetujuan */}
        <div className="mb-4">
          <label className="flex items-center space-x-2">
            <input
              type="checkbox"
              {...register("agreeToTerms", {
                required: "Anda harus menyetujui syarat dan ketentuan",
              })}
            />
            <span>Saya setuju dengan syarat & ketentuan</span>
          </label>
          {errors.agreeToTerms && (
            <p className="text-red-600 text-sm">
              {errors.agreeToTerms.message}
            </p>
          )}
        </div>

        {/* Tombol Submit */}
        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition"
        >
          Daftar
        </button>
      </form>
    </div>
  );
}
