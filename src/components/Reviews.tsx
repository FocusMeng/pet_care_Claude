const reviewsData = [
  { stars: 5, text: '每次带小饼干来洗澡都特别放心，美容师非常温柔耐心，小饼干也不排斥来这里。毛发护理效果超好，闻起来香香的！', name: '张女士', pet: '柴犬·饼干' },
  { stars: 5, text: '专业度非常高，第一次来就按照我家猫咪的脸型推荐了特别适合的造型，回家后邻居都夸好看！下次还来。', name: '李先生', pet: '布偶猫·云朵' },
  { stars: 5, text: '环境干净整洁，可以实时看视频，我家毛毛第一次洗澡以为会哭闹，结果美容师三两下就把它安抚好了，太厉害了！', name: '王小姐', pet: '比熊·毛毛' },
  { stars: 5, text: '价格合理，服务超值。SPA套餐用的精油护毛，我家金毛用完毛发顺滑发亮，比之前好太多了！强烈推荐！', name: '陈先生', pet: '金毛·豆豆' },
  { stars: 5, text: '已经是第三年的老客户了，每次都非常满意。团队非常专业，真的把每只宠物都当成自己的孩子对待。', name: '赵女士', pet: '英短·橘皮' },
  { stars: 5, text: '朋友推荐来的，真的没让我失望！上门接送服务特别贴心，省了我好多麻烦，以后都在这里洗了。', name: '孙先生', pet: '泰迪·花花' },
  { stars: 5, text: '店铺环境很好，宠物等待区有独立空间，不会互相打架应激。我家鸡蛋每次来都很开心，洗完毛量蓬蓬的！', name: '刘女士', pet: '龙猫·鸡蛋' },
  { stars: 5, text: '非常细心，会记录宠物的特殊情况。我家小白有皮肤敏感，他们特别为它选择了低敏配方，用心程度让人感动。', name: '吴先生', pet: '兔子·小白' },
]

const allReviews = [...reviewsData, ...reviewsData]

export default function Reviews() {
  return (
    <section id="reviews">
      <div className="container">
        <div className="section-header reveal">
          <span className="section-label">客户评价</span>
          <h2>主人们都这样说</h2>
          <p>真实客户反馈，每一条评价都是我们前进的动力</p>
          <div className="divider-line"></div>
        </div>
      </div>
      <div className="reviews-track-wrap">
        <div className="reviews-track">
          {allReviews.map((r, i) => (
            <div key={i} className="review-card">
              <div className="review-stars">{'★'.repeat(r.stars)}</div>
              <div className="review-text">&ldquo;{r.text}&rdquo;</div>
              <div className="review-author">
                <div className="review-avatar">🐾</div>
                <div>
                  <div className="review-name">{r.name}</div>
                  <div className="review-pet">{r.pet}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
