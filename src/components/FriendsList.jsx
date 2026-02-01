import FriendsItem from './FriendsItem';

function FriendsList({ friends, IdSplitBill, setIdSplitBill }) {
  return (
    <ul>
      {friends.map(friend => (
        <FriendsItem
          IdSplitBill={IdSplitBill}
          setIdSplitBill={setIdSplitBill}
          key={friend.id}
          friend={friend}
        />
      ))}
    </ul>
  );
}

export default FriendsList;
