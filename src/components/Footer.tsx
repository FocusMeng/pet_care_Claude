export default function Footer() {
  return (
    <footer>
      <div className="container">
        <div className="footer-inner">
          <div className="footer-brand">
            <a href="#" className="nav-logo">
              <div className="nav-logo-icon">🐾</div>
              <div className="nav-logo-text">
                毛茸茸宠物洗护
                <span>Pet Grooming SPA</span>
              </div>
            </a>
            <p className="footer-tagline">让每只宠物都能享受最温柔的照料，因为它们值得最好的。</p>
            <div className="footer-social">
              <a className="social-btn" href="#" title="微信">💬</a>
              <a className="social-btn" href="#" title="微博">🌐</a>
              <a className="social-btn" href="#" title="抖音">🎵</a>
              <a className="social-btn" href="#" title="小红书">📖</a>
            </div>
          </div>

          <div className="footer-col">
            <h4>服务项目</h4>
            <ul className="footer-links">
              <li><a href="#services">豪华沐浴套餐</a></li>
              <li><a href="#services">专业美容造型</a></li>
              <li><a href="#services">精油 SPA 护理</a></li>
              <li><a href="#services">口腔护理</a></li>
              <li><a href="#services">修甲护爪</a></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>快捷导航</h4>
            <ul className="footer-links">
              <li><a href="#pricing">收费标准</a></li>
              <li><a href="#about">关于我们</a></li>
              <li><a href="#reviews">客户评价</a></li>
              <li><a href="#contact">在线预约</a></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>联系信息</h4>
            <ul className="footer-links">
              <li><a href="#">📍 朝阳区三里屯路12号</a></li>
              <li><a href="#">📞 010-8888-9999</a></li>
              <li><a href="#">⏰ 9:00 – 20:00</a></li>
              <li><a href="#">💬 微信：maorong888</a></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© 2024 毛茸茸宠物洗护 · 保留所有权利</span>
          <span className="footer-paws">🐾 🐾 🐾</span>
          <span>用爱心与专业呵护每一只毛孩子</span>
        </div>
      </div>
    </footer>
  )
}
