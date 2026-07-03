import { useEffect, useRef, useState } from "react"
import { AiOutlineDown } from "react-icons/ai"

import CourseSubSectionAccordion from "./CourseSubSectionAccordion"

export default function CourseAccordionBar({ course, isActive, handleActive }) {
  const contentEl = useRef(null)
  const [active, setActive] = useState(false)
  const [sectionHeight, setSectionHeight] = useState(0)

  useEffect(() => {
    setActive(isActive?.includes(course._id))
  }, [course._id, isActive])

  useEffect(() => {
    setSectionHeight(active ? contentEl.current.scrollHeight : 0)
  }, [active])

  return (
    <div className="mb-3 overflow-hidden border border-solid border-richblack-600 bg-richblack-700 text-richblack-5 last:mb-0">
      <button
        type="button"
        className="flex w-full cursor-pointer items-start justify-between gap-4 bg-opacity-20 px-4 py-4 text-left transition hover:bg-richblack-600 sm:px-7 sm:py-6"
        onClick={() => handleActive(course._id)}
      >
        <div className="flex min-w-0 items-center gap-2">
          <i
            className={isActive.includes(course._id) ? "rotate-180" : "rotate-0"}
          >
            <AiOutlineDown />
          </i>
          <p className="break-words">{course?.sectionName}</p>
        </div>
        <span className="shrink-0 text-yellow-25">
          {`${course.subSection.length || 0} lecture(s)`}
        </span>
      </button>

      <div
        ref={contentEl}
        className="relative h-0 overflow-hidden bg-richblack-900 transition-[height] duration-[0.35s] ease-[ease]"
        style={{ height: sectionHeight }}
      >
        <div className="flex flex-col gap-2 px-4 py-4 font-semibold sm:px-7 sm:py-6">
          {course?.subSection?.map((subSec, i) => (
            <CourseSubSectionAccordion subSec={subSec} key={i} />
          ))}
        </div>
      </div>
    </div>
  )
}
