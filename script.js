var value1 = 0;

let elm_btn_zero = document.getElementById('id_btn_zero');
let elm_btn_preset = document.getElementById('id_btn_preset');
let elm_btn_inc2 = document.getElementById('id_btn_inc2');
let elm_btn_inc1 = document.getElementById('id_btn_inc1');
let elm_btn_dec1 = document.getElementById('id_btn_dec1');
let elm_btn_dec2 = document.getElementById('id_btn_dec2');

let elm_txt_value = document.getElementById('id_txt_value');

let elm_code_bits = document.getElementById('id_code_bits');
let elm_code_sign = document.getElementById('id_code_sign');
let elm_code_exp = document.getElementById('id_code_exp');
let elm_code_frac = document.getElementById('id_code_frac');


let elm_code_sign2 = document.getElementById('id_code_sign2');
let elm_code_exp2 = document.getElementById('id_code_exp2');
let elm_code_frac2 = document.getElementById('id_code_frac2');

window.addEventListener('load', () => {
  update();
});

elm_txt_value.addEventListener('input', () => {
  value1 = parseFloat(elm_txt_value.value);
  update(false);
})

elm_btn_zero.addEventListener('click', () => {
  value1 = 0;
  update();
});

elm_btn_preset.addEventListener('click', () => {
  value1 = 9007199254740992;
  update();
});

elm_btn_inc2.addEventListener('click', () => {
  value1 += 2;
  update();
});

elm_btn_inc1.addEventListener('click', () => {
  value1 += 1;
  update();
});

elm_btn_dec1.addEventListener('click', () => {
  value1 -= 1;
  update();
});

elm_btn_dec2.addEventListener('click', () => {
  value1 -= 2;
  update();
});

function doubleToBinary64(num) {
  const buffer = new ArrayBuffer(8);
  const view = new DataView(buffer);
  view.setFloat64(0, num);

  let binary = "";
  for (let i = 0; i < 8; i++) {
    const byte = view.getUint8(i);
    binary += byte.toString(2).padStart(8, "0");
  }
  return binary;
}

function parseDouble(num) {
  const bits = doubleToBinary64(num);
  return {
    sign: bits[0],
    exponent: bits.slice(1,8) + ' ' + bits.slice(8,12),
    fraction: bits.slice(12,16) + ' ' + bits.slice(16,24) + ' ' + bits.slice(24,32) + ' ' + bits.slice(32,40) + ' ' + bits.slice(40,48) + ' ' + bits.slice(48,56) + ' ' + bits.slice(56,64)
  };
}

function update(updateText = true) {
  if (updateText) {
    elm_txt_value.value = value1.toString();
  }
  //elm_code_bits.textContent = doubleToBinary64(value1);
  const bits = doubleToBinary64(value1);
  const persed = parseDouble(value1);
  elm_code_sign.textContent = persed.sign;
  elm_code_exp.textContent = persed.exponent;
  elm_code_frac.textContent = persed.fraction;

  elm_code_sign2.textContent = bits[0] == '0' ? '+' : '-';
  elm_code_exp2.textContent = parseInt(bits.slice(1,12), 2).toString(10);
  elm_code_frac2.textContent = bits.slice(12);
}
