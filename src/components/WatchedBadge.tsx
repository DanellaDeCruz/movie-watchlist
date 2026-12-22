import './WatchedBadge.css'

interface WatchedBadgeProps {
  watched: boolean
}

function WatchedBadge({ watched }: WatchedBadgeProps) {
  return (
    <span className={watched ? 'badge badge-watched' : 'badge badge-to-watch'}>
      {watched ? 'Watched' : 'To watch'}
    </span>
  )
}

export default WatchedBadge
