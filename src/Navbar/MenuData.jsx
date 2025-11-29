// Travels Images
import Airplane from "../assets/images/img1.jpg"
import Train from "../assets/images/img2.jpg"
import Cruise from "../assets/images/img3.jpg"
import Bus from "../assets/images/img4.jpg"
import IranTour from "../assets/images/img5.jpg"
import ForeignTour from "../assets/images/img6.jpg"
import OnedayTour from "../assets/images/img7.jpg"
import LuxaryTour from "../assets/images/img8.jpg"
import AdvantureTour from "../assets/images/img9.jpg"
import HistoricalTour from "../assets/images/img10.jpg"
import FamilyTour from "../assets/images/img11.jpg"
import HoneymoonTour from "../assets/images/img12.jpg"

// Services Images
import BookHotel from "../assets/images/img13.jpg"
import TravelInsurance from "../assets/images/img14.jpg"
import Passport from "../assets/images/img15.jpg"
import TravelGuide from "../assets/images/img16.jpg"
import TransferService from "../assets/images/img17.jpg"
import RentCar from "../assets/images/img18.jpg"
import CustomTravel from "../assets/images/img19.jpg"
import VIPTravel from "../assets/images/img20.jpg"
import CustomerSupport from "../assets/images/img21.jpg"

// Cities Images
import TehranImg from "../assets/images/img22.jpg"
import EsfahanImg from "../assets/images/img23.jpg"
import ShirazImg from "../assets/images/img24.jpg"
import MashhadImg from "../assets/images/img25.jpg"
import YazdImg from "../assets/images/img26.jpg"
import TabrizImg from "../assets/images/img27.jpg"
import IstanbulImg from "../assets/images/img28.jpg"
import DubaiImg from "../assets/images/img29.jpg"
import ParisImg from "../assets/images/img30.jpg"
import RomeImg from "../assets/images/img31.jpg"
import BangkokImg from "../assets/images/img32.jpg"
import KualaLumpurImg from "../assets/images/img33.jpg"
import KishImg from "../assets/images/img34.jpg"
import QeshmImg from "../assets/images/img35.jpg"
import RashtImg from "../assets/images/img36.jpg"
import VeniceImg from "../assets/images/img37.jpg"
import TokyoImg from "../assets/images/img38.jpg"
import MoscowImg from "../assets/images/img39.jpg"

const menuData = [
  {
    key: "travels",
    label: "سفرها",
    groups: [
      {
        title: "با هر وسیله‌ای دوست داری، راهی سفر شو",
        items: [
          { label: "پروازها", description: "سریع‌ترین راه برای رسیدن به مقصد شما", img: Airplane },
          { label: "قطارها", description: "سفری آرام و ایمن با چشم‌اندازهای زیبا", img: Train },
          { label: "اتوبوس‌ها", description: "انتخابی اقتصادی و در دسترس برای همه مسیرها", img: Bus },
          { label: "کشتی‌ها", description: "تجربه‌ای متفاوت روی آب‌های آرام.", img: Cruise },
        ],
      },
      {
        title: "مقصدتو انتخاب کن، بقیه‌اش با ما.",
        items: [
          { label: "تورهای داخلی", description: "کشف زیبایی‌های ایران", img: IranTour },
          { label: "تورهای خارجی", description: "سفر به شهرها و کشورهای دور و نزدیک", img: ForeignTour },
          { label: "تورهای یک‌روزه", description: "گردش سریع برای آخر هفته‌ها", img: OnedayTour },
          { label: "تورهای لوکس", description: "تجربه‌ای ویژه و فراموش‌نشدنی", img: LuxaryTour },
        ],
      },
      {
        title: "سبک سفر رو خودت انتخاب کن.",
        items: [
          { label: "ماجراجویی و طبیعت‌گردی", description: "کوه، جنگل و هیجان", img: AdvantureTour },
          { label: "فرهنگی و تاریخی", description: "آثار باستانی و تمدن‌ها", img: HistoricalTour },
          { label: "خانوادگی", description: "لحظه‌های شیرین کنار هم", img: FamilyTour },
          { label: "ماه عسل", description: "سفری رمانتیک و خاص", img: HoneymoonTour },
        ],
      },
    ],
  },
  {
    key: "services",
    label: "خدمات",
    groups: [
      {
        title: "همه چیز برای شروع سفر آماده‌ست.",
        items: [
          { label: "رزرو هتل‌ها", description: "اقامتی راحت و بی‌دغدغه در بهترین هتل‌ها", img: BookHotel },
          { label: "بیمه سفر", description: "امنیت و آرامش خاطر در تمام مسیر", img: TravelInsurance },
          { label: "ویزا و مدارک", description: "انجام سریع و مطمئن امور ویزا و مدارک", img: Passport },
        ],
      },
      {
        title: "در طول سفر کنار شما هستیم.",
        items: [
          { label: "راهنمای محلی", description: "شناخت بهتر مقصد با همراهی راهنمای حرفه‌ای", img: TravelGuide },
          { label: "ترانسفر فرودگاهی", description: "حمل‌ونقل آسان و راحت از/به فرودگاه", img: TransferService },
          { label: "اجاره خودرو", description: "آزادی کامل برای کشف مسیرهای دلخواه", img: RentCar },
        ],
      },
      {
        title: "سفر خاص برای شما طراحی می‌کنیم.",
        items: [
          { label: "تورهای شخصی‌سازی‌شده", description: "برنامه‌ریزی متناسب با سلیقه و نیاز شما", img: CustomTravel },
          { label: "برنامه‌های VIP", description: "تجربه‌ای لوکس و به‌یادماندنی در سفر", img: VIPTravel },
          { label: "پشتیبانی ۲۴/۷", description: "همیشه و در هر لحظه در دسترس شما", img: CustomerSupport },
        ],
      },
    ],
  },
  {
    key: "cities",
    label: "شهرها",
    groups: [
      {
        title: "شهرهای محبوب ایران",
        items: [
          { label: "تهران", description: "پایتخت پرهیاهو با جاذبه‌های متنوع", img: TehranImg },
          { label: "اصفهان", description: "نصف جهان با معماری باشکوه", img: EsfahanImg },
          { label: "شیراز", description: "شهر شعر و عطر بهارنارنج", img: ShirazImg },
          { label: "مشهد", description: "سفری زیارتی و معنوی", img: MashhadImg },
          { label: "یزد", description: "کوچه‌های خشتی و بادگیرهای تاریخی", img: YazdImg },
          { label: "تبریز", description: "نگین آذربایجان با فرهنگ غنی", img: TabrizImg },
        ],
      },
      {
        title: "شهرهای محبوب جهان",
        items: [
          { label: "استانبول", description: "ترکیبی از تاریخ و زندگی مدرن", img: IstanbulImg },
          { label: "دبی", description: "شهری مدرن با تفریحات بی‌پایان", img: DubaiImg },
          { label: "پاریس", description: "شهر عاشقان و برج ایفل", img: ParisImg },
          { label: "رم", description: "مهد تمدن و آثار تاریخی", img: RomeImg },
          { label: "بانکوک", description: "شهر معابد و غذاهای خیابانی", img: BangkokImg },
          { label: "کوالالامپور", description: "شهری پر جنب‌وجوش در قلب آسیا", img: KualaLumpurImg },
        ],
      },
      {
        title: "شهرهای خاص و منتخب",
        items: [
          { label: "کیش", description: "جزیره‌ای مدرن برای خرید و تفریح", img: KishImg },
          { label: "قشم", description: "جزیره‌ای بکر با شگفتی‌های طبیعی", img: QeshmImg },
          { label: "رشت", description: "مرکز گیلان با طبیعت و غذاهای بی‌نظیر", img: RashtImg },
          { label: "ونیز", description: "شهر روی آب با کانال‌های زیبا", img: VeniceImg },
          { label: "توکیو", description: "شهری مدرن و پرجنب‌وجوش", img: TokyoImg },
          { label: "موسکو", description: "شهر کلیساهای رنگارنگ و زندگی شهری پویا", img: MoscowImg },
        ],
      },
    ],
  },
]

export default menuData
