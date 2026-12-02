import * as direct from 'vue';
import { Fragment } from 'vue';

function _mergeNamespaces(n, m) {
	m.forEach(function (e) {
		e && typeof e !== 'string' && !Array.isArray(e) && Object.keys(e).forEach(function (k) {
			if (k !== 'default' && !(k in n)) {
				var d = Object.getOwnPropertyDescriptor(e, k);
				Object.defineProperty(n, k, d.get ? d : {
					enumerable: true,
					get: function () { return e[k]; }
				});
			}
		});
	});
	return Object.freeze(n);
}

var vue = /*#__PURE__*/_mergeNamespaces({
	__proto__: null
}, [direct]);

console.log(vue.Fragment);
console.log(Fragment);
console.log(direct.Fragment);
