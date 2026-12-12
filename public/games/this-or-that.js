// This Or That
const TOT='Coffee|Tea,Beach|Mountains,Cats|Dogs,Morning|Night,Sweet|Salty,Movie night|Game night,Text|Call,Summer|Winter'.split(',').map(x=>'This or that?::'+x);
reg(pr('This or That','⚖️',TOT,1));
