
import classNames from 'classnames';
import { Select } from 'antd';
import { DefaultOptionType } from 'antd/es/select';
import { DeploymentUnitOutlined, LoadingOutlined } from '@ant-design/icons';
import {
	renderTruncatedHeaderSelectLabel,
} from '../utils/headerSelectLabel';
import { useAppLayoutStore } from '../../store';
import {
	HEADER_SELECT_CLASSNAME,
	HEADER_STATIC_LABEL_CLASSNAME,
	MOBILE_SELECT_WRAPPER_CLASSNAME,
	MOBILE_TREE_SELECT_CLASSNAME,
	POPUP_STYLES,
	SELECT_WRAPPER_CLASSNAME,
} from '@/constants';

export interface IControlMultiCompanySelectorUIProps {
	optionsCompany: DefaultOptionType[];
	loadingAppLayout: boolean;
}
export type ControlMultiCompanySelectorUIProps = IControlMultiCompanySelectorUIProps;

export const ControlMultiCompanySelectorUI = ({
	optionsCompany,
	loadingAppLayout,
}: IControlMultiCompanySelectorUIProps) => {
	const { currentCompany, selectCompany } = useAppLayoutStore();

	const onSelect = (value: string) => {
		selectCompany(value);
	};

	const currentCompanyValue =
		currentCompany?.value !== undefined && currentCompany.value !== null
			? String(currentCompany.value)
			: undefined;

	const effectiveOptions =
		optionsCompany.length > 0
			? optionsCompany
			: currentCompany
				? [currentCompany]
				: [];

	const currentCompanyLabel =
		effectiveOptions.find(opt => String(opt.value) === currentCompanyValue)?.label ??
		currentCompany?.label ??
		'Empresa';

	const selectProps = {
		options: effectiveOptions,
		onChange: onSelect,
		value: currentCompanyValue,
		size: 'middle' as const,
		popupMatchSelectWidth: false,
		styles: POPUP_STYLES,
		loading: loadingAppLayout,
		disabled: loadingAppLayout || effectiveOptions.length === 0,
	};

	if (!loadingAppLayout && optionsCompany.length === 1) {
		const singleCompanyLabel = String(optionsCompany[0]?.label ?? '');

		return (
			<>
				<div
					className={classNames('hidden md:flex', SELECT_WRAPPER_CLASSNAME, HEADER_STATIC_LABEL_CLASSNAME)}
					title={singleCompanyLabel}
				>
					<span className="block truncate">{singleCompanyLabel}</span>
				</div>

				<div
					className={MOBILE_SELECT_WRAPPER_CLASSNAME}
					title={singleCompanyLabel}
					aria-label={singleCompanyLabel}
				>
					<span className="flex h-8 w-8 items-center justify-center rounded-lg border border-solid border-gray-200 bg-white-100 text-sm text-gray-700">
						<DeploymentUnitOutlined aria-hidden="true" />
					</span>
				</div>
			</>
		);
	}

	return (
		<>
			<div className={classNames('hidden md:block', SELECT_WRAPPER_CLASSNAME)}>
				<Select
					{...selectProps}
					placeholder={effectiveOptions.length === 0 && !loadingAppLayout ? 'Sin empresas asignadas' : 'Seleccione empresa'}
					className={HEADER_SELECT_CLASSNAME}
					labelRender={renderTruncatedHeaderSelectLabel}
				/>
			</div>

			<div
				className={MOBILE_SELECT_WRAPPER_CLASSNAME}
				title={String(currentCompanyLabel)}
			>
				<span
					aria-hidden="true"
					className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center text-sm text-gray-700 transition-colors group-hover:text-warning group-focus-within:text-warning"
				>
					{loadingAppLayout ? <LoadingOutlined /> : <DeploymentUnitOutlined />}
				</span>
				<Select
					{...selectProps}
					suffixIcon={null}
					placement="bottomLeft"
					className={MOBILE_TREE_SELECT_CLASSNAME}
				/>
			</div>
		</>
	);
};
