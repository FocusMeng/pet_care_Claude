const services = [
  {
    icon: '🛁',
    iconClass: 'icon-terra',
    title: '豪华沐浴套餐',
    desc: '使用天然植物精华洗护产品，深层清洁毛发与皮肤，配合专业手法按摩，让爱宠放松身心。',
    tag: '最受欢迎',
    delay: 'delay-1',
  },
  {
    icon: '✂️',
    iconClass: 'icon-sage',
    title: '专业美容造型',
    desc: '资深美容师根据宠物品种特点及主人喜好，定制专属造型方案，让爱宠美丽出众。',
    tag: '精品推荐',
    delay: 'delay-2',
  },
  {
    icon: '💆',
    iconClass: 'icon-gold',
    title: '精油 SPA 护理',
    desc: '采用进口宠物专用精油，深层滋养毛发，缓解皮肤干燥，让毛发更加柔顺亮泽。',
    tag: '高端体验',
    delay: 'delay-3',
  },
  {
    icon: '🦷',
    iconClass: 'icon-pink',
    title: '口腔护理清洁',
    desc: '专业宠物牙刷及牙膏，清除牙结石，消除口腔异味，维护口腔健康，让宠物口气清新。',
    tag: '健康保障',
    delay: 'delay-2',
  },
  {
    icon: '💅',
    iconClass: 'icon-brown',
    title: '修甲护爪服务',
    desc: '专业修剪指甲，打磨光滑，护理脚垫，有效防止抓伤及地板损伤，保护家人安全。',
    tag: '日常护理',
    delay: 'delay-3',
  },
  {
    icon: '🎀',
    iconClass: 'icon-blue',
    title: '节日主题造型',
    desc: '提供生日、节假日等特别场合的专属造型设计，可添加蝴蝶结、饰品，让爱宠成为焦点。',
    tag: '特色服务',
    delay: 'delay-4',
  },
]

export default function Services() {
  return (
    <section id="services">
      <div className="container">
        <div className="section-header reveal">
          <span className="section-label">我们的服务</span>
          <h2>全方位宠物洗护体验</h2>
          <p>从基础清洁到专业造型，我们为您的爱宠提供专业细致的一站式服务</p>
          <div className="divider-line"></div>
        </div>
        <div className="services-grid">
          {services.map((s) => (
            <div key={s.title} className={`service-card reveal ${s.delay}`}>
              <div className={`service-icon ${s.iconClass}`}>{s.icon}</div>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
              <span className="service-tag">{s.tag}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
