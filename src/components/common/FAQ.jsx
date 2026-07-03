import React, { useState } from "react"

const faqs = [
  {
    question: "What is StudyNotion?",
    answer:
      "StudyNotion is a fully functional ed-tech platform designed to create, consume, and rate educational content. It offers a seamless and interactive learning experience for students while providing a platform for instructors to showcase their expertise.",
  },
  {
    question: "Is StudyNotion free to use, or are there subscription plans?",
    answer:
      "StudyNotion offers various plans, including free access with limited features and premium subscription plans with additional benefits. Users can choose a plan that suits their needs and upgrade to unlock more features.",
  },
  {
    question: "Can I customize my profile on StudyNotion?",
    answer:
      "Yes, users can customize their profiles on StudyNotion. After creating an account, you can add information about yourself, such as your education background, interests, and profile picture.",
  },
  {
    question: "How can I create educational content on StudyNotion?",
    answer:
      "As an instructor, you can create educational content on StudyNotion by accessing the content creation tools available on the platform. These tools allow you to upload course materials, videos, quizzes, and other educational resources.",
  },
]

function FAQ() {
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <div className="bg-pure-greys-5 text-black">
      <section className="mx-auto w-full max-w-5xl px-4 py-12 transition duration-500 sm:px-6 lg:px-8">
        <h2 className="mb-10 text-center text-3xl font-bold">
          Frequently Asked Questions
        </h2>

        <div className="flex flex-col gap-4">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index

            return (
              <div
                key={faq.question}
                className="rounded-lg border bg-white p-4 transition-transform hover:shadow-lg"
              >
                <button
                  type="button"
                  className="flex w-full items-center justify-between gap-4 text-left text-base font-medium sm:text-lg"
                  onClick={() => setOpenIndex(isOpen ? -1 : index)}
                  aria-expanded={isOpen}
                >
                  <span>{faq.question}</span>
                  <svg
                    className={`h-6 w-6 shrink-0 transition-transform ${
                      isOpen ? "rotate-180" : "rotate-0"
                    }`}
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                  >
                    <path d="M10 12a1 1 0 0 1-.707-.293l-4-4a1 1 0 1 1 1.414-1.414L10 10.586l3.293-3.293a1 1 0 0 1 1.414 1.414l-4 4A1 1 0 0 1 10 12z" />
                  </svg>
                </button>
                <div
                  className={`overflow-hidden text-gray-700 transition-all duration-300 ${
                    isOpen ? "mt-3 max-h-48" : "max-h-0"
                  }`}
                >
                  <p>{faq.answer}</p>
                </div>
              </div>
            )
          })}
        </div>
      </section>
    </div>
  )
}

export default FAQ
