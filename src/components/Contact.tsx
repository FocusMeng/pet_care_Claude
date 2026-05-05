'use client'

import { useState } from 'react'

const contactItems = [
  { icon: '📍', label: '店铺地址', value: '北京市朝阳区三里屯路12号院2楼' },
  { icon: '📞', label: '预约电话', value: '010-8888-9999 / 138-0000-1234' },
  { icon: '⏰', label: '营业时间', value: '每日 9:00 – 20:00（节假日照常）' },
  { icon: '💬', label: '微信公众号', value: '毛茸茸宠物洗护（扫码关注）' },
]

export default function Contact() {
  const [toast, setToast] = useState({ show: false, text: '' })

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setToast({ show: true, text: '🎉 预约申请已提交！我们将在24小时内联系您确认' })
    setTimeout(() => setToast({ show: false, text: '' }), 3500)
    ;(e.target as HTMLFormElement).reset()
  }

  return (
    <>
      <div className={`toast${toast.show ? ' show' : ''}`}>{toast.text}</div>

      <section id="contact">
        <div className="container">
          <div className="section-header reveal">
            <span className="section-label">预约与联系</span>
            <h2>来让我们认识您的宝贝</h2>
            <p>填写预约信息，我们将在24小时内与您确认时间</p>
            <div className="divider-line"></div>
          </div>

          <div className="contact-inner">
            <div className="contact-info reveal-left">
              <span className="section-label">联系方式</span>
              <h2>
                随时欢迎<br />您的到来
              </h2>
              <p>无论您有任何关于宠物洗护的问题，欢迎随时联系我们。我们的客服团队将为您提供专业建议。</p>
              <div className="contact-items">
                {contactItems.map((item) => (
                  <div key={item.label} className="contact-item">
                    <div className="contact-icon">{item.icon}</div>
                    <div>
                      <div className="contact-item-label">{item.label}</div>
                      <div className="contact-item-value">{item.value}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="booking-form reveal-right">
              <h3>在线预约 🐾</h3>
              <form onSubmit={handleSubmit}>
                <div className="form-row">
                  <div className="form-group">
                    <label>主人姓名 *</label>
                    <input type="text" placeholder="您的姓名" required />
                  </div>
                  <div className="form-group">
                    <label>联系电话 *</label>
                    <input type="tel" placeholder="手机号码" required />
                  </div>
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label>宠物名字</label>
                    <input type="text" placeholder="宠物的名字" />
                  </div>
                  <div className="form-group">
                    <label>宠物种类 *</label>
                    <select required defaultValue="">
                      <option value="" disabled>请选择</option>
                      <option>犬类 🐶</option>
                      <option>猫类 🐱</option>
                      <option>兔子 🐇</option>
                      <option>其他小宠</option>
                    </select>
                  </div>
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label>选择服务</label>
                    <select defaultValue="">
                      <option value="">请选择套餐</option>
                      <option>基础洗护套餐</option>
                      <option>豪华 SPA 套餐</option>
                      <option>专属造型套餐</option>
                      <option>精油护理</option>
                      <option>其他（备注说明）</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>预约日期</label>
                    <input type="date" />
                  </div>
                </div>
                <div className="form-group">
                  <label>备注信息</label>
                  <textarea placeholder="宠物品种、体重、特殊需求或其他说明..."></textarea>
                </div>
                <button type="submit" className="form-submit">
                  🗓 提交预约申请
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
