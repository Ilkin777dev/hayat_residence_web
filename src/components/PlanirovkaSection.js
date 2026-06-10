import styles from "./PlanirovaSection.module.css";
import PlanirovkaCarousel from "./PlanirovkaCarousel";

const slides = [
  {
    image: "/images/planirovkaCarousekIMages/plan1.png",
    title: "Современная архитектура",
  },
  {
    image: "/images/planirovkaCarousekIMages/plan2.png",
    title: "Просторные квартиры",
  },
  {
    image: "/images/planirovkaCarousekIMages/plan3.png",
    title: "Развитая инфраструктура",
  },
  {
    image: "/images/planirovkaCarousekIMages/plan4.png",
    title: "Развитая инфраструктура",
  },
  {
    image: "/images/planirovkaCarousekIMages/plan5.png",
    title: "Развитая инфраструктура",
  },
  {
    image: "/images/planirovkaCarousekIMages/plan6.png",
    title: "Развитая инфраструктура",
  },
];

export default function PlanirovkaSection(){
    return (
        <div className={styles.planirovkaSectionWrapper}>
            <PlanirovkaCarousel slides={slides} />
        </div>
    );
}