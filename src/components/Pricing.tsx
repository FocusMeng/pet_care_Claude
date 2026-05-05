'use client'

import { useState } from 'react'

type TabType = 'dog' | 'cat' | 'other'

interface PriceCard {
  tier: string
  title: string
  price: string
  desc: string
  features: string[]
  featured?: boolean
  badge?: string
}

const dogCards: PriceCard[] = [
  {
    tier: '小型犬',
    title: '基础洗护套餐',
    price: '98',
    desc: '体重 10kg 以下',
    features: ['全身泡浴清洁', '吹干梳毛', '修剪趾甲', '清洁耳道', '挤肛门腺'],
  },
  {
    tier: '中型犬',
    title: '豪华 SPA 套餐',
    price: '168',
    desc: '体重 10–25kg',
    features: ['全身泡浴清洁', '精油护毛护理', '专业美容造型', '修剪趾甲 + 打磨', '耳朵 + 肛门腺护理', '送护毛喷雾一瓶'],
    featured: true,
    badge: '🔥 热门推荐',
  },
  {
    tier: '大型犬',
    title: '专属造型套餐',
    price: '258',
    desc: '体重 25kg 以上',
    features: ['深层清洁沐浴', '深层精油护毛', '全身专业造型', '全套护理项目', '拍照纪念服务', '下次9折优惠券'],
  },
]

const catCards: PriceCard[] = [
  {
    tier: '短毛猫',
    title: '基础洗护套餐',
    price: '118',
    desc: '适合各类短毛猫',
    features: ['全身泡浴清洁', '吹干梳毛', '修剪趾甲', '清洁耳道'],
  },
  {
    tier: '长毛猫',
    title: '长毛猫专属套餐',
    price: '188',
    desc: '波斯猫/布偶等',
    features: ['全身泡浴清洁', '深层蓬松梳理', '精油护毛护理', '修剪趾甲 + 打磨', '耳道清洁', '防静电护毛喷雾'],
    featured: true,
    badge: '🔥 猫咪首选',
  },
  {
    tier: '全猫适用',
    title: '猫咪 SPA 尊享',
    price: '238',
    desc: '极致护理体验',
    features: ['深层清洁沐浴', '精油全身按摩', '专业美容造型', '口腔护理清洁', '猫咪拍照纪念', '护理全套礼包'],
  },
]

const otherCards: PriceCard[] = [
  {
    tier: '兔子 / 豚鼠',
    title: '小宠基础护理',
    price: '68',
    desc: '小型宠物专属护理',
    features: ['温和清洁沐浴', '吹干梳理', '修剪趾甲'],
  },
  {
    tier: '雪貂 / 龙猫',
    title: '特宠专属套餐',
    price: '98',
    desc: '特殊宠物专业护理',
    features: ['专用配方洗护', '温和吹干梳理', '修剪趾甲', '基础检查报告'],
    featured: true,
    badge: '🐇 特别推荐',
  },
  {
    tier: '任意小宠',
    title: '小宠 SPA 套餐',
    price: '138',
    desc: '精致护理体验',
    features: ['专属洗护方案', '精油护毛护理', '全套护理项目', '护理纪念照片'],
  },
]

function PriceCardItem({ card, delay }: { card: PriceCard; delay: string }) {
  return (
    <div className={`price-card${card.featured ? ' featured' : ''} reveal ${delay}`}>
      {card.badge && <div className="price-badge">{card.badge}</div>}
      <div className="price-tier">{card.tier}</div>
      <div className="price-title">{card.title}</div>
      <div className="price-num">
        <sup>¥</sup>{card.price}<sub> 起</sub>
      </div>
      <div className="price-desc">{card.desc}</div>
      <ul className="price-features">
        {card.features.map((f) => (
          <li key={f}>{f}</li>
        ))}
      </ul>
      <a
        href="#contact"
        className={`btn-book ${card.featured ? 'btn-book-primary' : 'btn-book-outline'}`}
      >
        {card.featured ? '立即预约' : '预约此套餐'}
      </a>
    </div>
  )
}

const tabPanels: Record<TabType, PriceCard[]> = {
  dog: dogCards,
  cat: catCards,
  other: otherCards,
}

const delays = ['delay-1', 'delay-2', 'delay-3']

export default function Pricing() {
  const [activeTab, setActiveTab] = useState<TabType>('dog')

  return (
    <section id="pricing">
      <div className="container">
        <div className="section-header reveal">
          <span className="section-label">收费标准</span>
          <h2>透明定价，无隐形消费</h2>
          <p>根据宠物体型灵活定价，所有价格含税，服务前确认无隐藏收费</p>
          <div className="divider-line"></div>
        </div>

        <div className="pricing-tabs reveal delay-1">
          {(['dog', 'cat', 'other'] as TabType[]).map((type, i) => (
            <button
              key={type}
              className={`tab-btn${activeTab === type ? ' active' : ''}`}
              onClick={() => setActiveTab(type)}
            >
              {['🐶 犬类', '🐱 猫类', '🐇 其他小宠'][i]}
            </button>
          ))}
        </div>

        <div className="pricing-grid">
          {tabPanels[activeTab].map((card, i) => (
            <PriceCardItem key={card.title} card={card} delay={delays[i]} />
          ))}
        </div>

        <p className="pricing-note reveal">
          📌 以上价格为参考起始价，实际费用视宠物体型、毛发状况有所调整。欢迎致电咨询。
        </p>
      </div>
    </section>
  )
}
