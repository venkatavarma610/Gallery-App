
import './index.css'

const ThumbnailItem = props => {
  const {eachDetails, updateImg} = props
  const {thumbnailUrl, thumbnailAltText, id} = eachDetails

  const onCall = () => {
    updateImg(id)
  }

  return (
    <li className="each-list">
      <button type="button" onClick={onCall} className="btn">
        <img src={thumbnailUrl} alt={thumbnailAltText} className="img" />
      </button>
    </li>
  )
}
export default ThumbnailItem
