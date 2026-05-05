const miniCards = [
  { emoji: '🌿', title: '天然有机', desc: '精选植物配方，温和不刺激，适合各类肤质', delay: 'delay-1' },
  { emoji: '📱', title: '实时直播', desc: '护理全程视频直播，主人随时随地查看', delay: 'delay-2' },
  { emoji: '🏆', title: '专业认证', desc: '国家认证宠物美容师，技术扎实可靠', delay: 'delay-3' },
  { emoji: '🚗', title: '上门接送', desc: '提供上门接送服务，省时省力更方便', delay: 'delay-4' },
]

export default function Feature() {
  return (
    <section id="feature">
      <div className="container">
        <div className="feature-inner">
          <div className="feature-text reveal-left">
            <span className="section-label">为什么选择我们</span>
            <h2>用心对待每一位毛孩子</h2>
            <p>我们深知每只宠物都是家人最宝贵的伙伴，因此我们用专业技术与满满爱心，为每位来访的小客人提供无微不至的照料。</p>
            <ul className="feature-list">
              <li>
                <span className="feature-check">✓</span>
                全程监控，家长可随时查看宠物状态，安心放心
              </li>
              <li>
                <span className="feature-check">✓</span>
                只使用获认证的天然有机洗护产品，绝不刺激皮肤
              </li>
              <li>
                <span className="feature-check">✓</span>
                宠物美容师均持有国家职业资格认证证书
              </li>
              <li>
                <span className="feature-check">✓</span>
                独立护理空间，避免宠物间相互应激，安全舒适
              </li>
            </ul>
          </div>
          <div className="feature-cards reveal-right">
            {miniCards.map((c) => (
              <div key={c.title} className={`feature-mini-card ${c.delay}`}>
                <span className="emoji">{c.emoji}</span>
                <h4>{c.title}</h4>
                <p>{c.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
