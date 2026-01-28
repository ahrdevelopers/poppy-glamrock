var player;
var sdk;
var gameInstance = null;
var payments = null;

var id = '';
var itemPayment = '0';
var itemType = '1';

var audioAds = 0;
var sales = 0;
var gameShop = [];

YaGames.init().then(ysdk => {
    sdk = ysdk;
	sdk.getFlags().then(flags => {
        if (flags.sales != 0) {
            sales = flags.sales;
        }
    });
    sdk.adv.showFullscreenAdv({callbacks:{
		onOpen: () => {
			audioAds = 0;
		},
		onError: function(error) {
			ChangeCanvas();

			container. focus(); 
            window. focus(); 
            canvas.focus();

			audioAds = 1;
			gameInstance.SendMessage('IGSDK', 'AudioSet', 1);
		},
		onOffline: () => {
			ChangeCanvas();
			
			container. focus(); 
            window. focus(); 
            canvas.focus();

			audioAds = 1;
			gameInstance.SendMessage('IGSDK', 'AudioSet', 1);
		},
		onClose: function(wasShown) {
			ChangeCanvas();

			container. focus(); 
            window. focus(); 
            canvas.focus(); 

			audioAds = 1;
			gameInstance.SendMessage('IGSDK', 'AudioSet', 1);
		}
	}});
});

function Login(session) {
	ChangeCanvas();
	if(sdk.environment.i18n.lang == 'ru') gameInstance.SendMessage('IGSDK', 'SetLanguage', 'RU');
	else if(sdk.environment.i18n.lang == 'es') gameInstance.SendMessage('IGSDK', 'SetLanguage', 'ES');
	else if(sdk.environment.i18n.lang == 'pt') gameInstance.SendMessage('IGSDK', 'SetLanguage', 'PT');
	else if(sdk.environment.i18n.lang == 'tr') gameInstance.SendMessage('IGSDK', 'SetLanguage', 'TR');
	else if(sdk.environment.i18n.lang == 'fr') gameInstance.SendMessage('IGSDK', 'SetLanguage', 'FR');
	else if(sdk.environment.i18n.lang == 'de') gameInstance.SendMessage('IGSDK', 'SetLanguage', 'DE');
	else if(sdk.environment.i18n.lang == 'it') gameInstance.SendMessage('IGSDK', 'SetLanguage', 'IT');
	else if(sdk.environment.i18n.lang == 'id') gameInstance.SendMessage('IGSDK', 'SetLanguage', 'ID');
	else gameInstance.SendMessage('IGSDK', 'SetLanguage', 'EN');

	if(audioAds == 1) gameInstance.SendMessage('IGSDK', 'AudioSet', 1);

    Auth();
}

function Audio() {
	gameInstance.SendMessage('IGSDK', 'AudioSet', audioAds);
}

function Banned() {
	gameInstance.SetFullscreen(0);
    window.location.href = "./banned.html";
}

function initPlayer() {
    return sdk.getPlayer({ scopes: true }).then(_player => {
        player = _player;
		return player;
    });
}

function Auth() {
	var permissions = 'lite';
	initPlayer().then(_player => {
		if (_player.getMode() === 'lite') {
            ysdk.auth.openAuthDialog().then(() => {
				if (_player._personalInfo.scopePermissions.public_name == 'disallow') permissions = 'lite';
				else permissions = _player._personalInfo.scopePermissions.public_name;

				id = _player.getUniqueID();
				console.log("Yandex login success");
				user_temp = {"id": id, "name": _player.getName(), "photo": _player.getPhoto('medium'), "permissions": permissions, "sales": sales}; 
				gameInstance.SendMessage('IGSDK', 'LoginFinished', JSON.stringify(user_temp));

                initPlayer().catch(err => {
                    gameInstance.SendMessage('IGSDK', 'LoginError', 'auth failed');
                });
            }).catch(() => {
                gameInstance.SendMessage('IGSDK', 'LoginError', 'auth failed');
            });
        } else {
			if (_player._personalInfo.scopePermissions.public_name == 'disallow') permissions = 'lite';
			else permissions = _player._personalInfo.scopePermissions.public_name;

			id = _player.getUniqueID();
			console.log("Yandex login success");
			user_temp = {"id": id, "name": _player.getName(), "photo": _player.getPhoto('medium'), "permissions": permissions, "sales": sales}; 
			gameInstance.SendMessage('IGSDK', 'LoginFinished', JSON.stringify(user_temp));
		}
    }).catch(err => {
        gameInstance.SendMessage('IGSDK', 'LoginError', 'auth failed');
    });
}

	
function getStats(){
	player.getStats().then((result) => {
		if (JSON.stringify(result)== '{}')
		{
			temp_game = {"cs": 12, "s": 0, "dt": 0, "tt": 0, "t1": 0, "t2": 0, "cw": 1, "cm": 1, "csw": 4, "csm": 4, "dd": 0, "t_10": -1, "t_11": 0, "t_12": 0, "t_13": 0, "t_14": 0, "t_15": 0, "t_20": -1, "t_21": 0, "t_22": 0, "t_23": 0, "t_24": 0, "t_25": 0,"t_30": -1, "t_31": 0, "t_32": 0, "t_33": 0, "t_34": 0, "t_35": 0, "t_40": -1, "t_41": 0, "t_42": 0, "t_43": 0, "t_44": 0, "t_45": 0, "t_50": -1, "t_51": 0, "t_52": 0, "t_53": 0, "t_54": 0, "t_55": 0, "ct0": 0, "cl0": 0, "ct1": 0, "cl1": 0, "ct2": 0, "cl2": 0, "ct3": 0, "cl3": 0, "ct4": 0, "cl4": 0, "ct5": 0, "cl5": 0, "ct6": 0, "cl6": 0, "ct7": 0, "cl7": 0, "ct8": 0, "cl8": 0, "ct9": 0, "cl9": 0, "ct10": 0, "cl10": 0, "ct11": 0, "cl11": 0, "ct12": 0, "cl12": 0, "ct13": 0, "cl13": 0, "ct14": 0, "cl14": 0};
			player.setStats(temp_game).then(() => {});
			gameInstance.SendMessage('IGSDK', 'GetStats', JSON.stringify(temp_game));
		}
		else
		{
			temp_game = {"cs": result.cs, "s": result.s, "dt": result.dt, "tt": result.tt, "t1": result.t1, "t2": result.t2, "cw": result.cw, "cm": result.cm, "csw": result.csw, "csm": result.csm, "dd": result.dd, "t_10": result.t_10, "t_11": result.t_11, "t_12": result.t_12, "t_13": result.t_13, "t_14": result.t_14, "t_15": result.t_15, "t_20": result.t_20, "t_21": result.t_21, "t_22": result.t_22, "t_23": result.t_23, "t_24": result.t_24, "t_25": result.t_25, "t_30": result.t_30, "t_31": result.t_31, "t_32": result.t_32, "t_33": result.t_33, "t_34": result.t_34, "t_35": result.t_35, "t_40": result.t_40, "t_41": result.t_41, "t_42": result.t_42, "t_43": result.t_43, "t_44": result.t_44, "t_45": result.t_45, "t_50": result.t_50, "t_51": result.t_51, "t_52": result.t_52, "t_53": result.t_53, "t_54": result.t_54, "t_55": result.t_55, "ct0": result.ct0, "cl0": result.cl0, "ct1": result.ct1, "cl1": result.cl1, "ct2": result.ct2, "cl2": result.cl2, "ct3": result.ct3, "cl3": result.cl3, "ct4": result.ct4, "cl4": result.cl4, "ct5": result.ct5, "cl5": result.cl5, "ct6": result.ct6, "cl6": result.cl6, "ct7": result.ct7, "cl7": result.cl7, "ct8": result.ct8, "cl8": result.cl8, "ct9": result.ct9, "cl9": result.cl9, "ct10": result.ct10, "cl10": result.cl10, "ct11": result.ct11, "cl11": result.cl11, "ct12": result.ct12, "cl12": result.cl12, "ct13": result.ct13, "cl13": result.cl13, "ct14": result.ct14, "cl14": result.cl14};
        	gameInstance.SendMessage('IGSDK', 'GetStats', JSON.stringify(temp_game));
		}
    });
}

function setStats(CS, S, DT, TT, T1, T2, CW, CM, CSW, CSM, DD, T_10, T_11, T_12, T_13, T_14, T_15, T_20, T_21, T_22, T_23, T_24, T_25, T_30, T_31, T_32, T_33, T_34, T_35, T_40, T_41, T_42, T_43, T_44, T_45, T_50, T_51, T_52, T_53, T_54, T_55, CT0, CL0, CT1, CL1, CT2, CL2, CT3, CL3, CT4, CL4, CT5, CL5, CT6, CL6, CT7, CL7, CT8, CL8, CT9, CL9, CT10, CL10, CT11, CL11, CT12, CL12, CT13, CL13, CT14, CL14) {
	temp_game = {cs: CS, s: S, dt: DT, tt: TT, t1: T1, t2: T2, cw: CW, cm: CM, csw: CSW, csm: CSM, dd: DD, t_10: T_10, t_11: T_11, t_12: T_12, t_13: T_13, t_14: T_14, t_15: T_15, t_20: T_20, t_21: T_21, t_22: T_22, t_23: T_23, t_24: T_24, t_25: T_25, t_30: T_30, t_31: T_31, t_32: T_32, t_33: T_33, t_34: T_34, t_35: T_35, t_40: T_40, t_41: T_41, t_42: T_42, t_43: T_43, t_44: T_44, t_45: T_45, t_50: T_50, t_51: T_51, t_52: T_52, t_53: T_53, t_54: T_54, t_55: T_55, ct0: CT0, cl0: CL0, ct1: CT1, cl1: CL1, ct2: CT2, cl2: CL2, ct3: CT3, cl3: CL3, ct4: CT4, cl4: CL4, ct5: CT5, cl5: CL5, ct6: CT6, cl6: CL6, ct7: CT7, cl7: CL7, ct8: CT8, cl8: CL8, ct9: CT9, cl9: CL9, ct10: CT10, cl10: CL10, ct11: CT11, cl11: CL11, ct12: CT12, cl12: CL12, ct13: CT13, cl13: CL13, ct14: CT14, cl14: CL14};
	player.setStats(temp_game).then(() => {});
}

function ReloadPage() { 
    location.reload();
}

function getLeaderboard(){
	sdk.getLeaderboards().then(lb => {
        lb.getLeaderboardEntries('rating', { quantityTop: 20, includeUser: true })
        .then((result) => {
            if (result.entries) {
				if(result.entries.length > 20) {
					for (var i = 0; i < 20; i++) {
						var entry = result.entries[i];
						array_entries = {"id": entry.player.uniqueID, "name": entry.player.publicName, "score": entry.score, "avatar": entry.player.getAvatarSrc('medium')};
						gameInstance.SendMessage('IGSDK', 'GetRankingYandex', JSON.stringify(array_entries));
					}
				} else {
					for (var i = 0; i < result.entries.length; i++) {
						var entry = result.entries[i];
						array_entries = {"id": entry.player.uniqueID, "name": entry.player.publicName, "score": entry.score, "avatar": entry.player.getAvatarSrc('medium')};
						gameInstance.SendMessage('IGSDK', 'GetRankingYandex', JSON.stringify(array_entries));
					}
				}
				gameInstance.SendMessage('IGSDK', 'FinalRanking', result.userRank.toString());
            }
        });
    });
}

function setLeaderboard(level){
	sdk.getLeaderboards().then(lb => {
        lb.setLeaderboardScore('rating', level);
    });
}

function getTournamentReward(number){
	sdk.getLeaderboards().then(lb => {
        lb.getLeaderboardEntries('t' + number, { quantityTop: 20, includeUser: true })
        .then((result) => {
            if (result.entries) {
				gameInstance.SendMessage('IGSDK', 'YandexReward', result.userRank.toString());
            }
        });
    });
}

function getTournament(number){
	sdk.getLeaderboards().then(lb => {
        lb.getLeaderboardEntries('t' + number, { quantityTop: 20, includeUser: true })
        .then((result) => {
            if (result.entries) {
				if(result.entries.length > 20) {
					for (var i = 0; i < 20; i++) {
						var entry = result.entries[i];
						array_entries = {"id": entry.player.uniqueID, "name": entry.player.publicName, "score": entry.score};
						gameInstance.SendMessage('IGSDK', 'TournamentYa', JSON.stringify(array_entries));
					}
				} else {
					for (var i = 0; i < result.entries.length; i++) {
						var entry = result.entries[i];
						array_entries = {"id": entry.player.uniqueID, "name": entry.player.publicName, "score": entry.score};
						gameInstance.SendMessage('IGSDK', 'TournamentYa', JSON.stringify(array_entries));
					}
				}
				
				gameInstance.SendMessage('IGSDK', 'FinalTournamentRanking', result.userRank.toString());
            }
        });
    });
}

function setTournament(level, number, tickets){
	sdk.getLeaderboards().then(lb => {
		lb.setLeaderboardScore('rating', level);
    });
	setTimeout(setPlayerTournament, 2000, number, tickets);
}

function setPlayerTournament(number, tickets){
	sdk.getLeaderboards().then(lb => {
        lb.setLeaderboardScore('t' + number, tickets);
    });
}

function Ads(type) {
	if(type == 2) {
		sdk.adv.showFullscreenAdv({
			callbacks: {
				onClose: function(wasShown) {
					gameInstance.SendMessage('IGSDK', 'AdsInterstitialError');
				},
				onError: function(error) {
					gameInstance.SendMessage('IGSDK', 'AdsInterstitialError');
				}
			}
		})
	} else if(type != 0) {
		sdk.adv.showRewardedVideo({
			callbacks: {
				onRewarded: () => {
					gameInstance.SendMessage('IGSDK', 'AdsRewardedComplete');
				},
				onClose: () => {
					gameInstance.SendMessage('IGSDK', 'AdsRewardedError');
				},
				onError: () => {
					gameInstance.SendMessage('IGSDK', 'AdsRewardedError');
				}
			}
		});
	}
}

function addCoins(value) {
	return player.incrementStats({CSDonate: value});
}

function consumePurchase(purchase) {
	var buy_item = 0;
	var coins = 0;
    if (purchase.productID == '1') buy_item = 1;
    else if (purchase.productID == '2') buy_item = 2;
	else if (purchase.productID == '3') buy_item = 3;
	else if (purchase.productID == '4') buy_item = 4;

	if(buy_item == 1) coins = 10000;
	else if(buy_item == 2) coins = 30000;
	else if(buy_item == 3) coins = 100000;
	else if(buy_item == 4) coins = 250000;

	if(buy_item > 0 && buy_item < 5) {
		addCoins(coins).then(() => payments.consumePurchase(purchase.purchaseToken));
		gameInstance.SendMessage('IGSDK', 'CompleteCoins', (buy_item));
	}
}

function ShopItemBuy(buy_type, buy_item) {
	var type = 0;
	var coins = 0;
	
	if(buy_type == 0) {
		if(buy_item == 1) {
			type = 1;
			coins = 10000;
		} else if(buy_item == 2) {
			type = 2;
			coins = 30000;
		} else if(buy_item == 3) {
			type = 3;
			coins = 100000;
		} else if(buy_item == 4) {
			type = 4;
			coins = 250000;
		}
	}

	payments.purchase({id: type}).then(purchase => {
		addCoins(coins).then(() => payments.consumePurchase(purchase.purchaseToken));
		gameInstance.SendMessage('IGSDK', 'ShopItemComplete');
	})
	.catch(error => {
		console.log("Yandex Purchase error");
		console.warn(error);
	});
}

$(window).on("beforeunload", function() {
	gameInstance.SendMessage('game controller', 'save_details_cadres');
});

$(document).on("submit", "form", function(event) {
	$(window).off("beforeunload");
});

function LoadingAPI() {
    sdk.features.LoadingAPI?.ready();
	
	sdk.getPayments({signed: true}).then(_payments => {
		payments = _payments;
		_payments.getCatalog().then(products => {
			gameShop = products;
			if(gameShop.length > 0) {
				var array_shop = '';
				for (var i = 0; i < gameShop.length; i++) {
					var shopItem = gameShop[i];
					array_shop += shopItem.priceValue + '-' + shopItem.priceCurrencyCode + ',';
				}
				gameInstance.SendMessage('IGSDK', 'ShopItems', array_shop);
			}
		});
		payments.getPurchases().then(purchases => purchases.forEach(consumePurchase));
	}).catch(err => {})
}