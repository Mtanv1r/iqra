
import Image from "next/image";
import HomeBooks from "./components/homeBooks";
import MostReaded from "./components/mostReaded";
import { Swiper } from "swiper/react";
import ReaderReviews from "./components/ReaderReviews";

export default function Home() {
  return (
    <div>
   <HomeBooks></HomeBooks>
   <MostReaded></MostReaded>
   <ReaderReviews></ReaderReviews>

    </div>
  );
}
