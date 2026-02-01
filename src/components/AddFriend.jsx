function AddFriend({ addNewFriend }) {
  function addFriendForm(formData) {
    const name = formData.get('name');
    const image = formData.get('foto');
    const newFriend = {
      name,
      image,
      balance: 0,
      id: Date.now(),
    };
    addNewFriend(newFriend);
  }

  return (
    <>
      <form
        action={addFriendForm}
        className='form-add-friend'
      >
        <label htmlFor='name'>👫Впишіть ім'я</label>
        <input
          type='text'
          name='name'
          id='name'
          required
        />
        <label htmlFor='foto'>🌄Фото</label>
        <input
          type='text'
          name='foto'
          id='foto'
          defaultValue='https://i.pravatar.cc/48'
        />
        <button
          className='button'
          type='submit'
        >
          Додати
        </button>
      </form>
    </>
  );
}

export default AddFriend;
