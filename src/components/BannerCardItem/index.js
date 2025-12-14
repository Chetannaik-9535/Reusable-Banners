// Write your code here.
import './index.css'

const ReusableBanners = props => {
  const {bannerdetails} = props
  const {headerText, description, className} = bannerdetails

  return (
    <li className={className}>
      <div className="ReusableBanners-card-container">
        <h1 className="heading">{headerText}</h1>
        <p className="description">{description}</p>
        <button className="button">Show more</button>
      </div>
    </li>
  )
}

export default ReusableBanners

/*
  git config --global user.email naikc8468@gmail.com  Reusable-Banners
   git remote add origin https://github.com/Chetannaik-9535/Reusable-Banners.git
*/