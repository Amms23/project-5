fetch("./deal.json")
.then(res => res.json())
.then ( data=>{
    const deal = data.sale.bigdeals;
    const dealHTML = deal.map(item =>`
        <div class="col-12 col-sm-6 col-md-4 col-lg-3">
        <div class="card" >
        <div class="line">
          <div class="image container mt-2">
            <div class="card-body">
              <h3 class="heading text-center text-dark fw-bold">${item.name}</h3>
              <hr>
              <img src="${item.image}" class="card-img-top" alt="" width="100%">
            </div>
            <h6 class="head text-center">${item.include}</h6>
            <button class="btnn bg-light text-center mb-3">${item.price}</button>
          </div>
        </div>
      </div>
      </div>
      `).join("")
      document.querySelector(".best-deals").innerHTML= dealHTML
})