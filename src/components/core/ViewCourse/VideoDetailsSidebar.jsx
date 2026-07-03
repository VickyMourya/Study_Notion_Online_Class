import { useEffect, useState } from "react"
import { BsChevronDown } from "react-icons/bs"
import { IoIosArrowBack } from "react-icons/io"
import { useSelector } from "react-redux"
import { useLocation, useNavigate, useParams } from "react-router-dom"

import IconBtn from "../../common/IconBtn"

export default function VideoDetailsSidebar({ setReviewModal }) {
  const [activeStatus, setActiveStatus] = useState("")
  const [videoBarActive, setVideoBarActive] = useState("")
  const navigate = useNavigate()
  const location = useLocation()
  const { sectionId, subSectionId } = useParams()
  const {
    courseSectionData,
    courseEntireData,
    totalNoOfLectures,
    completedLectures,
  } = useSelector((state) => state.viewCourse)

  useEffect(() => {
    if (!courseSectionData.length) return

    const currentSectionIndx = courseSectionData.findIndex(
      (data) => data._id === sectionId
    )

    const currentSubSectionIndx = courseSectionData?.[
      currentSectionIndx
    ]?.subSection.findIndex((data) => data._id === subSectionId)

    const activeSubSectionId =
      courseSectionData?.[currentSectionIndx]?.subSection?.[
        currentSubSectionIndx
      ]?._id

    setActiveStatus(courseSectionData?.[currentSectionIndx]?._id)
    setVideoBarActive(activeSubSectionId)
  }, [courseSectionData, location.pathname, sectionId, subSectionId])

  return (
    <div className="flex h-auto w-full flex-col border-r-[1px] border-r-richblack-700 bg-richblack-800 lg:sticky lg:top-0 lg:h-[calc(100vh-3.5rem)] lg:w-[320px] lg:max-w-[350px]">
      <div className="mx-4 flex flex-col items-start justify-between gap-y-4 border-b border-richblack-600 py-5 text-lg font-bold text-richblack-25 sm:mx-5">
        <div className="flex w-full items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => {
              navigate("/dashboard/enrolled-courses")
            }}
            className="flex h-9 w-9 items-center justify-center rounded-full bg-richblack-100 p-1 text-richblack-700 transition hover:scale-90"
            title="back"
          >
            <IoIosArrowBack size={30} />
          </button>
          <IconBtn
            text="Add Review"
            customClasses="ml-auto shrink-0"
            onclick={() => setReviewModal(true)}
          />
        </div>
        <div className="flex flex-col">
          <p className="break-words">{courseEntireData?.courseName}</p>
          <p className="text-sm font-semibold text-richblack-500">
            {completedLectures?.length} / {totalNoOfLectures}
          </p>
        </div>
      </div>

      <div className="max-h-[60vh] overflow-y-auto lg:max-h-[calc(100vh-5rem)]">
        {courseSectionData.map((course, index) => (
          <div
            className="mt-2 cursor-pointer text-sm text-richblack-5"
            onClick={() => setActiveStatus(course?._id)}
            key={index}
          >
            <div className="flex flex-row justify-between gap-3 bg-richblack-600 px-4 py-4 sm:px-5">
              <div className="min-w-0 flex-1 font-semibold">
                {course?.sectionName}
              </div>
              <div className="flex items-center gap-3">
                <span
                  className={`${
                    activeStatus === course?._id
                      ? "rotate-0"
                      : "rotate-180"
                  } transition-all duration-500`}
                >
                  <BsChevronDown />
                </span>
              </div>
            </div>

            {activeStatus === course?._id && (
              <div className="transition-[height] duration-500 ease-in-out">
                {course.subSection.map((topic, i) => (
                  <div
                    className={`flex gap-3 px-4 py-2 sm:px-5 ${
                      videoBarActive === topic._id
                        ? "bg-yellow-200 font-semibold text-richblack-800"
                        : "hover:bg-richblack-900"
                    }`}
                    key={i}
                    onClick={() => {
                      navigate(
                        `/view-course/${courseEntireData?._id}/section/${course?._id}/sub-section/${topic?._id}`
                      )
                      setVideoBarActive(topic._id)
                    }}
                  >
                    <input
                      type="checkbox"
                      checked={completedLectures.includes(topic?._id)}
                      onChange={() => {}}
                    />
                    <span className="min-w-0 break-words">{topic.title}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
