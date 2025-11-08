var container = document.getElementById('membershipContainer');
    var addNewBtn = document.getElementById('addNewBtn');

    addNewBtn.addEventListener('click', () => {
      var newItem = document.createElement('div');
      newItem.classList.add('membership-item', 'mb-3');
      newItem.innerHTML = `
        <div class="row g-3 align-items-end">
          <div class="col-md-3">
            <label class="form-label small">Title <span class="text-danger">*</span></label>
            <input type="text" class="form-control rounded-2 " placeholder="Add Title">
          </div>
          <div class="col-md-8">
            <label class="form-label small">About Membership <span class="text-danger">*</span></label>
            <input type="text" class="form-control rounded-2" >
          </div>
          <div class="col-md-1 mb-2">
            <a class=" text-decoration-none text-danger w-100 delete-btn">Delete</a>
          </div>
        </div>
      `;
      container.appendChild(newItem);
    });

    container.addEventListener('click', (e) => {
      if (e.target.classList.contains('delete-btn')) {
        e.target.closest('.membership-item').remove();
      }
    });