'use client'

import Link from "next/link";
import { useState } from "react";
import { useForm } from 'react-hook-form'

export default function Page() {
    return (
        <>
            <div className="flex flex-col max-w-screen-xl mx-auto ">
                <nav className="flex mt-4" aria-label="Breadcrumb">
                    <ol className="inline-flex items-center space-x-1 md:space-x-3">
                        <li className="inline-flex items-center">
                            <Link href="/" className="inline-flex items-center text-sm font-medium text-gray-700 hover:text-primary">
                                <svg className="w-3 h-3 mr-2.5" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 20 20">
                                    <path d="m19.707 9.293-2-2-7-7a1 1 0 0 0-1.414 0l-7 7-2 2a1 1 0 0 0 1.414 1.414L2 10.414V18a2 2 0 0 0 2 2h3a1 1 0 0 0 1-1v-4a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v4a1 1 0 0 0 1 1h3a2 2 0 0 0 2-2v-7.586l.293.293a1 1 0 0 0 1.414-1.414Z" />
                                </svg>
                                Home
                            </Link>
                        </li>
                        <li>
                            <div className="flex items-center">
                                <svg className="w-3 h-3 mx-1 text-gray-400" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 6 10">
                                    <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m1 9 4-4-4-4" />
                                </svg>
                                <Link href="/contact" className="ml-1 text-sm font-medium text-gray-700 hover:text-primary md:ml-2">Contact</Link>
                            </div>
                        </li>
                    </ol>
                </nav>
                <h2 className="my-16 text-3xl font-bold leading-none tracking-tight text-gray-900 uppercase font-oswald md:text-4xl">
                    <span className="text-primary"> Contact</span>
                </h2>

                <div className="flex flex-col gap-10 mb-16 md:flex-row">
                    <table className="w-full text-sm text-left text-gray-500 md:w-1/2 border-x">
                        <tbody>
                            <tr className='bg-white font-book border-y'>
                                <th scope='row' className="px-6 py-4 font-medium text-black ">
                                    Address
                                </th>
                                <td className="px-6 py-4">
                                    Mechi Multiple Campus, Jhapa 57200, Koshi, Nepal
                                    {' '}<br />
                                    <a className='italic font-bold underline text-primary' href='https://maps.app.goo.gl/rk2PFUVEcHLKjch99' target='_none'>View Directions</a>
                                </td>
                            </tr>
                            <tr className='bg-white border-t font-book'>
                                <th scope='row' className="px-6 py-4 font-medium text-black ">
                                    Phone
                                </th>
                                <td className="px-6 py-4">
                                    <a className='text-primary hover:underline' href='tel:+977 9842105110' target='_none'>
                                        +977 984-2105110
                                    </a>
                                </td>
                            </tr>
                            <tr className='bg-white font-book border-y'>
                                <th scope='row' className="px-6 py-4 font-medium text-black cursor-pointer whitespace-nowrap hover:underline">
                                    Email
                                </th>
                                <td className="px-6 py-4">
                                    <a className='underline text-primary' href='mailto:mmcbsccsitassociation@gmail.com' target='_none'>
                                        Click Here
                                    </a>
                                </td>
                            </tr>
                            <tr className='bg-white font-book border-y'>
                                <th scope='row' className="px-6 py-4 font-medium text-black cursor-pointer whitespace-nowrap hover:underline">
                                    Facebook
                                </th>
                                <td className="px-6 py-4">
                                    <a className='flex items-center gap-2 text-primary hover:underline' href='https://www.facebook.com/mmsbsccsit/' target='_none'>
                                        <i className="text-base text-blue-700 bi bi-facebook"></i>
                                        Facebook Page
                                    </a>
                                </td>
                            </tr>

                        </tbody>
                    </table>
                    <ContactComponent />
                </div>

            </div>
        </>
    )
}

function ContactComponent() {
    const [sent, setSent] = useState(false)
    const [eSent, setESent] = useState(false)
    const [sending, setSending] = useState(false)

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors }
    } = useForm();

    const onSubmit = async (data) => {
        setSending(true)
        const { name, email, message } = data;

        try {
            await fetch('https://discord.com/api/webhooks/1188871374379434015/wbON-vvB8fCUw8xZzkvMyYRrrBG7MM_kSndCu95fh19u0YqF0cFnituNhQRkzixmlLZo', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    content: `**Name:** ${name}\n**Email:** ${email}\n**Message:** ${message}`
                })
            });
            reset();
            setESent(true);
            setSending(false);
        }
        catch (e) {
            setSending(false);
        }

        return new Promise(resolve => {
            setTimeout(() => {
                resolve();
            }, 2000);
        });

    }
    return (
        <>
            <div className='md:w-1/2'>
                <div className='p-2 bg-primary'>
                    <h2 className='text-lg text-white uppercase font-oswald'>
                        Get to our inbox!
                    </h2>
                </div>
                <form onSubmit={handleSubmit(onSubmit)} className='flex flex-col w-full gap-5'>
                    <div className='mt-5'>
                        <label htmlFor='name' className='text-sm text-gray-500 font-book'>Full Name</label>
                        <input type='text' className='w-full p-2 border' id='name'
                            {...register('name', {
                                required: { value: true, message: 'You need to enter your full name.' },
                                pattern: {
                                    value: /^[a-zA-Z]+\s[a-zA-Z]+$/,
                                    message: 'Please enter your FULL name.'
                                }
                            })}
                        />
                        {errors.name && <p className='mt-2 text-sm italic text-red-800 font-book'>{errors.name.message}</p>}
                    </div>
                    <div>
                        <label htmlFor='email' className='text-sm text-gray-500 font-book'>Email</label>
                        <input type='email' className='w-full p-2 border' id='email'
                            {...register('email', {
                                required: {
                                    value: true,
                                    message: 'You need to enter your email.'
                                },
                                pattern: {
                                    value: /^[a-zA-Z0-9+_.-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/i,
                                    message: 'Please enter a valid email address.'
                                },
                            })}
                        />
                        {errors.email && <p className='mt-2 text-sm italic text-red-800 font-book'>{errors.email.message}</p>}
                    </div>
                    <div>
                        <label htmlFor='message' className='text-sm text-gray-500 font-book'>Message</label>
                        <textarea className='w-full p-2 border resize-none' id='message' rows='4'
                            {...register('message', {
                                required: {
                                    value: true,
                                    message: 'You need to enter your message.'
                                },
                            })}
                        />
                    </div>
                    {eSent === true && <p className='text-sm italic text-green-800 font-book'>
                        Message received. We'll get back to you as soon as possible.
                    </p>}
                    <button className='p-2 font-bold text-white border-2 bg-primary hover:bg-white border-primary hover:text-primary font-book'>
                        {
                            sending === true ? <div className='flex items-center justify-center gap-2'>
                                <div className='w-4 h-4 border-t-2 border-b-2 border-white rounded-full animate-spin'></div>
                                <span>Sending...</span>
                            </div> : 'Send'
                        }
                    </button>
                </form>
            </div>
        </>
    )

}