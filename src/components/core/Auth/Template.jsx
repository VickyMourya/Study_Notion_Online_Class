import { useSelector } from "react-redux"

import frameImg from "../../../assets/Images/frame.png"
import LoginForm from "./LoginForm"
import SignupForm from "./SignupForm"

function Template({ title, description1, description2, image, formType }) {
  const { loading } = useSelector((state) => state.auth)

  return (
    <div className="grid place-items-center px-4 pt-10 sm:px-6 lg:px-0">
      {loading ? (
        <div className="spinner"></div>
      ) : (
        <div className="mx-auto flex w-full max-w-maxContent flex-col-reverse justify-between gap-y-10 py-12 md:flex-row md:gap-x-12 md:gap-y-0">
          <div className="mx-auto w-full max-w-[450px] md:mx-0">
            <h1 className="text-3xl font-semibold leading-tight text-richblack-5 sm:text-[1.875rem] sm:leading-[2.375rem]">
              {title}
            </h1>
            <p className="mt-4 text-base leading-7 sm:text-[1.125rem] sm:leading-[1.625rem]">
              <span className="text-richblack-100">{description1}</span>{" "}
              <span className="font-edu-sa font-bold italic text-blue-100">
                {description2}
              </span>
            </p>
            {formType === "signup" ? <SignupForm /> : <LoginForm />}
          </div>
          <div className="relative mx-auto w-full max-w-[450px] md:mx-0">
            <img
              src={frameImg}
              alt="Pattern"
              loading="lazy"
              className="h-auto w-full"
            />
            <img
              src={image}
              alt="Students"
              loading="lazy"
              className="absolute right-2 top-0 z-10 w-[92%] sm:right-4 sm:-top-4"
            />
          </div>
        </div>
      )}
    </div>
  )
}

export default Template
