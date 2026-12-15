// Homepage hero — Hero工廠 H10 Editorial Cover (EN / zh-TW / zh-CN).
// Every slide is laid out like a magazine cover: masthead, issue line, cover story, cover lines.
import type { ReactNode } from "react";
import { HeroStage, type HeroSlide } from "@/components/hero-stage";
import { useSiteLanguage } from "@/lib/i18n";
import { ORDER_URL } from "@/lib/site";

type L = { en: ReactNode; tw: ReactNode; cn: ReactNode };

// Hero size per device. Header (not over the hero) = 36px top bar + 88px row (phone/tablet) / 96px (lg).
// phone max(440, min(560, 100svh − header − 120)) · tablet portrait min(70svh, 640)
// laptop/desktop min(80svh, 750, 100svh − header − 64) so the next section peeks, never below 460.
const HERO_H =
  "h-[max(440px,min(560px,calc(100svh-245px)))] md:h-[min(70svh,640px)] lg:h-[max(460px,min(80svh,750px,calc(100svh-197px)))]";

function Buttons({
  light,
  primary,
  secondary,
  secondaryHref,
}: {
  light: boolean;
  primary: ReactNode;
  secondary: ReactNode;
  secondaryHref: string;
}) {
  const { href } = useSiteLanguage();
  return (
    <div data-hero-in className="flex flex-wrap gap-3">
      <a
        href={href(ORDER_URL)}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 rounded-sm bg-[#ca3134] px-6 py-3 text-sm font-semibold uppercase tracking-wider text-white transition-colors hover:bg-[#a5262a]"
      >
        <span aria-hidden="true">→</span>
        {primary}
      </a>
      <a
        href={href(secondaryHref)}
        className={`inline-flex items-center rounded-sm border px-6 py-3 text-sm font-semibold uppercase tracking-wider transition-colors ${
          light
            ? "border-[#1d418f] text-[#1d418f] hover:bg-[#1d418f] hover:text-white"
            : "border-white/80 text-white hover:bg-white hover:text-[#1d418f]"
        }`}
      >
        {secondary}
      </a>
    </div>
  );
}

function Cover({
  light = false,
  main = false,
  issue,
  kicker,
  title,
  body,
  lines,
  primary,
  secondary,
  secondaryHref,
}: {
  light?: boolean;
  main?: boolean;
  issue: ReactNode;
  kicker: ReactNode;
  title: ReactNode;
  body: ReactNode;
  lines: { n: string; text: ReactNode }[];
  primary: ReactNode;
  secondary: ReactNode;
  secondaryHref: string;
}) {
  const H = main ? "h1" : "h2";
  const ink = light ? "text-[#1d418f]" : "text-white";
  const soft = light ? "text-[#17233f]/75" : "text-white/85";
  return (
    <div className="relative h-full">
      {!light && (
        <div
          className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-black/45"
          aria-hidden
        />
      )}
      <div className="relative mx-auto flex h-full max-w-7xl flex-col px-5 pb-16 pt-5 lg:px-8 lg:pt-7">
        {/* masthead + issue line */}
        <div
          data-hero-in
          className={`flex items-end justify-between gap-4 border-b pb-2 ${light ? "border-[#1d418f]/30" : "border-white/40"}`}
        >
          <span
            className={`font-display text-[clamp(44px,min(9vw,12svh),120px)] font-black leading-[0.8] tracking-[-0.04em] ${light ? "text-[#ca3134]" : "text-white"}`}
          >
            TTOP
          </span>
          <span
            className={`hidden pb-1 text-right text-[11px] font-bold uppercase leading-relaxed tracking-[0.25em] sm:block ${soft}`}
          >
            {issue}
          </span>
        </div>
        <div className="mt-auto grid items-end gap-8 lg:grid-cols-[1.5fr_1fr]">
          <div className="flex flex-col gap-4">
            <p
              data-hero-in
              className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.3em] text-[#ca3134]"
            >
              <span
                className={`inline-block h-[2px] w-12 ${light ? "bg-[#ca3134]" : "bg-[#ff8a8a]"}`}
                aria-hidden
              />
              <span className={light ? "" : "text-[#ffb6b6]"}>{kicker}</span>
            </p>
            <H
              data-hero-title
              className={`font-display text-[clamp(34px,min(6.6vw,9svh),96px)] font-black leading-[0.95] tracking-[-0.02em] ${ink}`}
            >
              {title}
            </H>
            <p
              data-hero-in
              className={`max-w-xl text-base leading-relaxed max-sm:hidden md:text-lg lg:[@media(max-height:760px)]:hidden ${soft}`}
            >
              {body}
            </p>
            <Buttons
              light={light}
              primary={primary}
              secondary={secondary}
              secondaryHref={secondaryHref}
            />
          </div>
          {/* cover lines */}
          <ul data-hero-in className="hidden flex-col gap-3 lg:flex">
            {lines.map((l) => (
              <li
                key={l.n}
                className={`flex items-baseline gap-3 border-t pt-3 ${light ? "border-[#1d418f]/20" : "border-white/30"}`}
              >
                <span className="font-display text-sm font-bold tabular-nums text-[#ca3134]">
                  {l.n}
                </span>
                <span className={`text-sm font-semibold uppercase tracking-wider ${ink}`}>
                  {l.text}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export function EditorialHero() {
  const { locale } = useSiteLanguage();
  const p = (v: L) => (locale === "zh-TW" ? v.tw : locale === "zh-CN" ? v.cn : v.en);
  const order = p({ en: "Order Online", tw: "線上訂餐", cn: "在线订餐" });

  const slides: HeroSlide[] = [
    {
      kind: "designed",
      canvas: "dots",
      reveal: "fade",
      textFx: "chars",
      content: (
        <Cover
          light
          main
          issue={p({
            en: (
              <>
                No. 01 · Richmond, BC
                <br />
                Cambie Road edition
              </>
            ),
            tw: (
              <>
                第 01 期 · Richmond, BC
                <br />
                Cambie Road 店
              </>
            ),
            cn: (
              <>
                第 01 期 · Richmond, BC
                <br />
                Cambie Road 店
              </>
            ),
          })}
          kicker={p({ en: "Taiwan Taipei Original Pot", tw: "台灣台北原味", cn: "台湾台北原味" })}
          title={p({
            en: (
              <>
                Old-world <em className="font-normal italic text-[#ca3134]">flavour.</em>
                <br />
                Maximum authenticity.
              </>
            ),
            tw: (
              <>
                <em className="font-normal italic text-[#ca3134]">經典台灣風味</em>
                <br />
                道地雞鍋
              </>
            ),
            cn: (
              <>
                <em className="font-normal italic text-[#ca3134]">经典台湾风味</em>
                <br />
                地道鸡锅
              </>
            ),
          })}
          body={p({
            en: "Taiwanese chicken pot, bentos and street snacks in Richmond — simmered in Hua Diao wine sauce, served the way Taipei eats.",
            tw: "Richmond 的台灣雞鍋、便當與街頭小吃，以花雕酒醬慢燉，原汁原味的台北滋味。",
            cn: "Richmond 的台湾鸡锅、便当与街头小吃，以花雕酒酱慢炖，原汁原味的台北滋味。",
          })}
          lines={[
            { n: "01", text: p({ en: "Hua Diao chicken pot", tw: "花雕雞鍋", cn: "花雕鸡锅" }) },
            {
              n: "02",
              text: p({ en: "Bentos with three sides", tw: "三樣配菜便當", cn: "三样配菜便当" }),
            },
            {
              n: "03",
              text: p({
                en: "Formosa Chef-Pacs at home",
                tw: "在家吃 Formosa 冷凍包",
                cn: "在家吃 Formosa 冷冻包",
              }),
            },
          ]}
          primary={order}
          secondary={p({ en: "View Menu", tw: "查看菜單", cn: "查看菜单" })}
          secondaryHref="/menu"
        />
      ),
    },
    {
      kind: "photo",
      src: "/images/hero-chicken-pot-spread.webp",
      alt: p({
        en: "TTOP Hua Diao chicken pot surrounded by fresh add-ons",
        tw: "TTOP 花雕雞鍋與新鮮加料",
        cn: "TTOP 花雕鸡锅与新鲜加料",
      }) as string,
      reveal: "shutters",
      textFx: "lines",
      content: (
        <Cover
          issue={p({
            en: (
              <>
                Cover story
                <br />
                The signature pot
              </>
            ),
            tw: (
              <>
                封面故事
                <br />
                招牌雞鍋
              </>
            ),
            cn: (
              <>
                封面故事
                <br />
                招牌鸡锅
              </>
            ),
          })}
          kicker={p({ en: "Cover story", tw: "封面故事", cn: "封面故事" })}
          title={p({
            en: (
              <>
                The pot that
                <br />
                started it all.
              </>
            ),
            tw: (
              <>
                一切，
                <br />
                從這一鍋開始。
              </>
            ),
            cn: (
              <>
                一切，
                <br />
                从这一锅开始。
              </>
            ),
          })}
          body={p({
            en: "Boneless chicken thigh, wok-fried and simmered in Hua Diao wine sauce with mushrooms, greens and the add-ons you pick.",
            tw: "去骨雞腿肉先大火快炒，再以花雕酒醬燉煮，搭配菇類、青菜與您挑選的加料。",
            cn: "去骨鸡腿肉先大火快炒，再以花雕酒酱炖煮，搭配菇类、青菜与您挑选的加料。",
          })}
          lines={[
            {
              n: "A1",
              text: p({ en: "Small pot for one or two", tw: "小鍋 一至兩人", cn: "小锅 一至两人" }),
            },
            {
              n: "A2",
              text: p({ en: "Large pot for the table", tw: "大鍋 全桌分享", cn: "大锅 全桌分享" }),
            },
            { n: "+", text: p({ en: "Hand-picked add-ons", tw: "自選加料", cn: "自选加料" }) },
          ]}
          primary={order}
          secondary={p({ en: "See the Menu", tw: "看菜單", cn: "看菜单" })}
          secondaryHref="/menu"
        />
      ),
    },
    {
      kind: "photo",
      src: "/images/home-hero-01.jpg",
      alt: p({
        en: "A full table of TTOP dishes: chicken pot, sides and snacks",
        tw: "滿桌 TTOP 料理：雞鍋、小菜與點心",
        cn: "满桌 TTOP 料理：鸡锅、小菜与点心",
      }) as string,
      reveal: "circle",
      textFx: "blur",
      content: (
        <Cover
          issue={p({
            en: (
              <>
                Feature
                <br />
                Dining in · Richmond
              </>
            ),
            tw: (
              <>
                專題
                <br />
                Richmond 內用
              </>
            ),
            cn: (
              <>
                专题
                <br />
                Richmond 堂食
              </>
            ),
          })}
          kicker={p({
            en: "Feature · Bring everyone",
            tw: "專題 · 揪團來吃",
            cn: "专题 · 约上大家",
          })}
          title={p({
            en: (
              <>
                A table full
                <br />
                of Taipei.
              </>
            ),
            tw: (
              <>
                一整桌的
                <br />
                台北味。
              </>
            ),
            cn: (
              <>
                一整桌的
                <br />
                台北味。
              </>
            ),
          })}
          body={p({
            en: "Pot in the middle, taro fries, prawn toast and street snacks around it. Service in English or Mandarin on Cambie Road.",
            tw: "雞鍋擺中間，芋頭條、蝦多士與台灣小吃圍一圈。Cambie Road 店內提供英文與國語服務。",
            cn: "鸡锅摆中间，芋头条、虾多士与台湾小吃围一圈。Cambie Road 店内提供英文与普通话服务。",
          })}
          lines={[
            { n: "01", text: p({ en: "Dine in & take out", tw: "內用與外帶", cn: "堂食与外带" }) },
            {
              n: "02",
              text: p({
                en: "Group orders & catering",
                tw: "團體訂餐與外燴",
                cn: "团体订餐与外烩",
              }),
            },
            {
              n: "03",
              text: p({ en: "Stars never expire", tw: "集點永不過期", cn: "积分永不过期" }),
            },
          ]}
          primary={order}
          secondary={p({ en: "Catering", tw: "外燴服務", cn: "外烩服务" })}
          secondaryHref="/catering"
        />
      ),
    },
    {
      kind: "photo",
      src: "/images/hero-fried-chicken-bento.webp",
      alt: p({
        en: "Deep-fried chicken leg bento with three Taiwanese sides",
        tw: "炸雞腿便當配三樣台式小菜",
        cn: "炸鸡腿便当配三样台式小菜",
      }) as string,
      reveal: "diagonal",
      textFx: "words",
      content: (
        <Cover
          issue={p({
            en: (
              <>
                Lunch special
                <br />
                Taipei lunch hour
              </>
            ),
            tw: (
              <>
                午餐特輯
                <br />
                台北午餐時光
              </>
            ),
            cn: (
              <>
                午餐特辑
                <br />
                台北午餐时光
              </>
            ),
          })}
          kicker={p({ en: "The classic Taiwanese bento", tw: "經典台式便當", cn: "经典台式便当" })}
          title={p({
            en: (
              <>
                Crispy chicken.
                <br />
                Three sides.
              </>
            ),
            tw: (
              <>
                酥脆雞腿，
                <br />
                三樣配菜。
              </>
            ),
            cn: (
              <>
                酥脆鸡腿，
                <br />
                三样配菜。
              </>
            ),
          })}
          body={p({
            en: "Golden chicken leg over jasmine rice with marinated egg, seasonal greens and Taiwanese noodles. School and daycare lunch programs too.",
            tw: "金黃炸雞腿配茉莉香米、滷蛋、當季青菜與台式麵。也提供學校與幼兒園午餐方案。",
            cn: "金黄炸鸡腿配茉莉香米、卤蛋、当季青菜与台式面。也提供学校与幼儿园午餐方案。",
          })}
          lines={[
            { n: "B4", text: p({ en: "Deep-fried chicken leg", tw: "炸雞腿", cn: "炸鸡腿" }) },
            { n: "B3", text: p({ en: "Deep-fried pork chop", tw: "炸排骨", cn: "炸排骨" }) },
            { n: "B7", text: p({ en: "Stewed pork belly", tw: "滷五花肉", cn: "卤五花肉" }) },
          ]}
          primary={p({ en: "Order a Bento", tw: "訂便當", cn: "订便当" })}
          secondary={p({ en: "School Lunch", tw: "學校午餐", cn: "学校午餐" })}
          secondaryHref="/school-lunch"
        />
      ),
    },
  ];

  return (
    <HeroStage
      key={locale}
      slides={slides}
      className={`bg-[#faf6ef] ${HERO_H}`}
      overlay="rgba(10,20,45,0.25)"
      designedBg="linear-gradient(90deg, rgba(29,65,143,.06) 1px, transparent 1px) 0 0/120px 100%, radial-gradient(90% 80% at 85% 20%, #fff 0%, #faf6ef 55%, #f3ead9 100%)"
      canvasColor="#1d418f"
      accent="#ca3134"
      track="rgba(110,118,140,.55)"
      intervalMs={7500}
    />
  );
}
