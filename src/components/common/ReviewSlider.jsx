import React, { useEffect, useState } from "react";
import ReactStars from "react-rating-stars-component";
import { Autoplay, FreeMode, Pagination, Navigation } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/free-mode";
import "swiper/css/pagination";
import "swiper/css/autoplay";
import "swiper/css/navigation";
import "../../App.css";
import { FaStar } from "react-icons/fa";

function ReviewSlider() {
  const [reviews, setReviews] = useState([]);
  const [slidesPerView, setSlidesPerView] = useState(1);
  const truncateWords = 30;

  useEffect(() => {
    const updateSlidesPerView = () => {
      if (window.innerWidth < 750) {
        setSlidesPerView(1);
      } else if (window.innerWidth < 1100) {
        setSlidesPerView(2);
      } else {
        setSlidesPerView(3);
      }
    };

    updateSlidesPerView();
    window.addEventListener("resize", updateSlidesPerView);
    return () => window.removeEventListener("resize", updateSlidesPerView);
  }, []);

  useEffect(() => {
    setReviews([
      {
        user: { firstName: "John", lastName: "Doe", image: "" },
        course: { courseName: "React for Beginners" },
        review:
          "This is an amazing course! It helped me understand the basics of React in a very simple and efficient way.",
        rating: 4.5,
      },
      {
        user: { firstName: "Jane", lastName: "Smith", image: "" },
        course: { courseName: "Advanced JavaScript" },
        review:
          "I loved this course. The examples were very clear and the instructor was great at explaining complex topics.",
        rating: 5,
      },
      {
        user: { firstName: "Alice", lastName: "Johnson", image: "" },
        course: { courseName: "CSS Flexbox and Grid" },
        review:
          "A must-take course for anyone looking to improve their CSS skills. Highly recommend!",
        rating: 4,
      },
      {
        user: { firstName: "Bob", lastName: "Brown", image: "" },
        course: { courseName: "Fullstack Development" },
        review:
          "Great course covering both frontend and backend development. The projects were very practical.",
        rating: 4.8,
      },
    ]);
  }, []);

  return (
    <div className="w-full text-lg">
      <div className="mx-auto my-12 w-full max-w-maxContent px-4 sm:px-6 lg:px-0">
        <Swiper
          slidesPerView={slidesPerView}
          spaceBetween={24}
          loop
          freeMode
          autoplay={{
            delay: 2500,
            disableOnInteraction: false,
          }}
          modules={[FreeMode, Pagination, Autoplay, Navigation]}
          navigation
          className="w-full"
        >
          {reviews.map((review, i) => (
            <SwiperSlide key={i}>
              <div className="flex h-full flex-col gap-3 rounded-xl bg-richblack-800 p-4 text-[14px] text-richblack-25 sm:p-5">
                <div className="flex items-center gap-3">
                  <img
                    src={
                      review?.user?.image
                        ? review?.user?.image
                        : `https://api.dicebear.com/5.x/initials/svg?seed=${review?.user?.firstName} ${review?.user?.lastName}`
                    }
                    alt=""
                    className="h-10 w-10 rounded-full object-cover"
                  />
                  <div className="min-w-0">
                    <h1 className="font-semibold text-richblack-5">{`${review?.user?.firstName} ${review?.user?.lastName}`}</h1>
                    <h2 className="truncate text-[12px] font-medium text-richblack-500">
                      {review?.course?.courseName}
                    </h2>
                  </div>
                </div>
                <p className="flex-1 text-center font-medium italic text-richblack-5">
                  {review?.review.split(" ").length > truncateWords
                    ? `"${review?.review
                        .split(" ")
                        .slice(0, truncateWords)
                        .join(" ")} ..."`
                    : `"${review?.review}"`}
                </p>
                <div className="mx-auto flex flex-col items-center gap-1">
                  <ReactStars
                    count={5}
                    value={review.rating}
                    size={20}
                    edit={false}
                    activeColor="#ffd700"
                    emptyIcon={<FaStar />}
                    fullIcon={<FaStar />}
                  />
                  <h3 className="font-semibold text-yellow-100 text-center">
                    {review.rating.toFixed(1)}
                  </h3>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
}

export default ReviewSlider;
