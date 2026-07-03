import { FaCheck } from "react-icons/fa"
import { useSelector } from "react-redux"

import CourseBuilderForm from "./CourseBuilder/CourseBuilderForm"
import CourseInformationForm from "./CourseInformation/CourseInformationForm"
import PublishCourse from "./PublishCourse"

export default function RenderSteps() {
  const { step } = useSelector((state) => state.course)

  const steps = [
    { id: 1, title: "Course Information" },
    { id: 2, title: "Course Builder" },
    { id: 3, title: "Publish" },
  ]

  return (
    <>
      <div className="mb-2 flex w-full items-center justify-center">
        {steps.map((item, index) => (
          <div key={item.id} className="flex flex-1 items-center">
            <div className="flex flex-1 flex-col items-center">
              <button
                type="button"
                className={`grid aspect-square w-[34px] cursor-default place-items-center rounded-full border-[1px] ${
                  step === item.id
                    ? "border-yellow-50 bg-yellow-900 text-yellow-50"
                    : "border-richblack-700 bg-richblack-800 text-richblack-300"
                } ${step > item.id ? "bg-yellow-50 text-richblack-900" : ""}`}
              >
                {step > item.id ? <FaCheck className="font-bold" /> : item.id}
              </button>
            </div>
            {index !== steps.length - 1 && (
              <div
                className={`mx-2 h-[1px] flex-1 border-dashed border-b-2 ${
                  step > item.id ? "border-yellow-50" : "border-richblack-500"
                }`}
              />
            )}
          </div>
        ))}
      </div>

      <div className="mb-10 flex w-full select-none justify-between gap-2">
        {steps.map((item) => (
          <div
            key={item.id}
            className="flex min-w-0 flex-1 flex-col items-center gap-y-2"
          >
            <p
              className={`text-center text-sm ${
                step >= item.id ? "text-richblack-5" : "text-richblack-500"
              }`}
            >
              {item.title}
            </p>
          </div>
        ))}
      </div>

      {step === 1 && <CourseInformationForm />}
      {step === 2 && <CourseBuilderForm />}
      {step === 3 && <PublishCourse />}
    </>
  )
}
