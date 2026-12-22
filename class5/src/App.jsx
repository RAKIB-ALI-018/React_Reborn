import React from 'react';
import { useForm } from 'react-hook-form';

const App = () => {

  const { register, handleSubmit, reset, formState: { errors } } = useForm()
  console.log(errors)

  const formSubmitHandler = (data) => {
    console.log(data)
    reset()
  }

  return (
    <div className='min-h-screen bg-linear-to-br from-slate-950 via-indigo-950 to-slate-900 flex justify-center items-center p-4'>

      <div className='w-full max-w-md bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl shadow-2xl p-8'>

        {/* Header */}
        <div className='text-center mb-8'>
          <div className='w-14 h-14 mx-auto mb-4 rounded-2xl bg-linear-to-br from-indigo-500 to-pink-500 flex items-center justify-center text-2xl shadow-lg'>
            ✨
          </div>
          <h1 className='text-3xl font-bold text-white'>Create Account</h1>
          <p className='text-slate-400 text-sm mt-2'>
            Fill in your details to get started
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit(formSubmitHandler)} className='flex flex-col gap-3'>

          <div className='flex flex-col gap-1.5'>
            <label className='text-sm font-medium text-slate-300'>Full Name</label>
            <input
              {...register('name', { required: 'Name is required.', minLength: { value: 3, message: 'Name must be at least 3 characters.' } })}
              type="text"
              placeholder='John Doe'
              className='w-full h-12 px-4 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-slate-500 outline-none transition focus:border-indigo-400 focus:ring-2 focus:ring-indigo-500/40'
            />
            {errors.name && <p className='text-red-500 mt-0'>{errors.name.message}</p>}
          </div>


          <div className='flex flex-col gap-1.5'>
            <label className='text-sm font-medium text-slate-300'>Email</label>
            <input
              {...register('email', {
                required: 'Email is required.',
                pattern: {
                  value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                  message: 'Enter a valid email.'
                }
              })}
              type="email"
              placeholder='john@example.com'
              className='w-full h-12 px-4 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-slate-500 outline-none transition focus:border-indigo-400 focus:ring-2 focus:ring-indigo-500/40'
            />
            {errors.email && <p className='text-red-500 mt-0'>{errors.email.message}</p>}
          </div>

          <div className='flex flex-col gap-1.5'>
            <label className='text-sm font-medium text-slate-300'>Phone Number</label>
            <input
              {...register('phoneNumber', {
                required: 'Phone Number is required.',
                pattern: {
                  value: /^[0-9]{10}$/,
                  message: 'Enter a valid 10 digit phone number.'
                }
              })}
              type="tel"
              placeholder='+91 98765 43210'
              className='w-full h-12 px-4 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-slate-500 outline-none transition focus:border-indigo-400 focus:ring-2 focus:ring-indigo-500/40'
            />
            {errors.phoneNumber && <p className='text-red-500 mt-0'>{errors.phoneNumber.message}</p>}
          </div>

          <div className='flex flex-col gap-1.5'>
            <label className='text-sm font-medium text-slate-300'>Profession</label>
            <input
              {...register('profession', { required: 'Profession is required.' })}
              type="text"
              placeholder='Web Developer'
              className='w-full h-12 px-4 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-slate-500 outline-none transition focus:border-indigo-400 focus:ring-2 focus:ring-indigo-500/40'
            />
            {errors.profession && <p className='text-red-500 mt-0'>{errors.profession.message}</p>}
          </div>

          <button
            type="submit"
            className='mt-2 w-full h-12 rounded-xl bg-linear-to-r from-indigo-500 to-pink-500 text-white font-semibold shadow-lg shadow-indigo-500/30 transition hover:opacity-90 hover:-translate-y-0.5 active:scale-95'
          >
            Submit
          </button>

        </form>

        <p className='text-center text-xs text-slate-500 mt-6'>
          Your information is safe with us 🔒
        </p>

      </div>
    </div>
  );
};

export default App;