import FriendsItem from './FriendsItem';

function FriendsList({ friends }) {
  return (
    <div className='sidebar'>
      <ul>
        {friends.map(friend => (
          <FriendsItem
            key={friend.id}
            friend={friend}
          />
        ))}
      </ul>
    </div>
  );
}

export default FriendsList;
