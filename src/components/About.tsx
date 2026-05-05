const team = [
  { avatar: '👩', name: '李美玲', role: '首席美容师 · 8年经验' },
  { avatar: '👨', name: '张志远', role: '资深造型师 · 6年经验' },
  { avatar: '👩', name: '王晓雪', role: '护理专员 · 5年经验' },
]

export default function About() {
  return (
    <section id="about">
      <div className="container">
        <div className="about-inner">
          <div className="about-gallery reveal-left">
            <div className="about-img about-img-1">🐩</div>
            <div className="about-img about-img-2">🐱</div>
            <div className="about-img about-img-3">🐕</div>
            <div className="about-badge-float">
              <div className="about-badge-num">8+</div>
              <div className="about-badge-text">
                年专业<br />服务经验
              </div>
            </div>
          </div>

          <div className="about-text reveal-right">
            <span className="section-label">关于我们</span>
            <h2>
              源于热爱，<br />精于专业
            </h2>
            <p>
              毛茸茸宠物洗护创立于2016年，由一群真正热爱动物的专业人士共同创办。我们深信，每只宠物都值得被温柔以待，每次洗护都应该是一次愉快的体验。
            </p>
            <p>
              八年来，我们坚持使用天然有机的洗护产品，不断提升美容技艺，累计服务超过3000只小动物，收获了无数主人的信赖与好评。
            </p>
            <p>
              我们的店铺位于北京朝阳区，交通便利，设有专属停车位。欢迎携带爱宠来店体验，或提前电话预约上门接送服务。
            </p>
            <div className="about-team">
              {team.map((m) => (
                <div key={m.name} className="team-member">
                  <div className="team-avatar">{m.avatar}</div>
                  <div className="team-info">
                    <div className="name">{m.name}</div>
                    <div className="role">{m.role}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
