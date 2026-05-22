for(let y=1.5;y>=-1.5;y-=0.1) {
    let bieuThuc=0;
    let dongHienTai="";
    for(let x=-1.5;x<=1.5;x+=0.05) {
        bieuThuc = Math.pow((Math.pow(x, 2)+Math.pow(y, 2)-1), 3) - Math.pow(x, 2) * Math.pow(y, 3);
        if (bieuThuc<=0) {
            dongHienTai += "*";
        } else {
            dongHienTai += " ";
        }
    }
    console.log(dongHienTai);
}