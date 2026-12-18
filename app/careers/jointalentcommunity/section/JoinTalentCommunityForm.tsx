"use client";

import {
    useEffect,
    useMemo,
    useState,
    type ChangeEvent,
    type FormEvent,
} from "react";

import {
    getCountries,
    getStatesOfCountry,
    type ICountry,
    type IState,
} from "@countrystatecity/countries-browser";

import {
    getCountryCallingCode,
    getCountries as getPhoneCountries,
    isValidPhoneNumber,
    type CountryCode,
} from "libphonenumber-js";

import styles from "../styles/JoinTalentCommunityForm.module.css";

const MAX_FILE_SIZE = 1 * 1024 * 1024;

const ALLOWED_FILE_EXTENSIONS = [
    "doc",
    "docx",
    "pdf",
    "txt",
];

const INTEREST_AREAS = [
    "Programa de Estágio / Trainee",
    "Infraestrutura",
    "Tecnologia",
    "Análise de Negócios e Estratégia",
    "Controladoria",
    "Relacionamento com Investidores",
    "Operação de Trading",
    "BG Digital",
    "Desenvolvimento de Negócios",
    "Gestão de Negócios",
    "Gabinete do CEO",
    "Diretoria de Operações",
    "Outros",
    "TI",
    "Investimentos Diretos",
    "Investimentos Privados",
    "Alta Gestão",
    "Trading",
];

type FormErrors = {
    firstName?: string;
    lastName?: string;
    email?: string;
    phoneCountryCode?: string;
    interest?: string;
    phone?: string;
    city?: string;
    resume?: string;
    terms?: string;
};

type FormStatus = "idle" | "validated";

type PhoneCountryOption = {
    countryCode: CountryCode;
    callingCode: string;
    countryName: string;
};

function FieldError({
    id,
    message,
}: {
    id: string
    message?: string;
}) {
    if (!message) {
        return null;
    }

    return (
        <span
            id={id}
            className={styles.fieldError}
            role="alert"
        >
            {message}
        </span>
    );
}

export function JoinTalentCommunityForm() {
    const [countries, setCountries] = useState<ICountry[]>([]);
    const [states, setStates] = useState<IState[]>([]);

    const [countriesLoading, setCountriesLoading] = useState(true);
    const [statesLoading, setStatesLoading] = useState(false);
    const [countriesError, setCountriesError] = useState(false);
    const [statesError, setStatesError] = useState(false);

    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [email, setEmail] = useState("");
    const [phoneCountryCode, setPhoneCountryCode] = useState<CountryCode | "">("");
    const [country, setCountry] = useState("");
    const [state, setState] = useState("");
    const [city, setCity] = useState("");
    const [interest, setInterest] = useState("");
    const [phone, setPhone] = useState("");

    const [resume, setResume] = useState<File | null>(null);

    const [termsAccepted, setTermsAccepted] = useState(false);
    const [marketingConsent, setMarketingConsent] = useState(false);
    const [messagingConsent, setMessagingConsent] = useState(false);

    const [errors, setErrors] = useState<FormErrors>({});
    const [formStatus, setFormStatus] = useState<FormStatus>("idle");

    const [attemptedSubmit, setAttemptedSubmit] = useState(false);

    const termsUrl = process.env.NEXT_PUBLIC_TERMS_URL;
    const privacyUrl = process.env.NEXT_PUBLIC_PRIVACY_URL;

    const phoneCountries = useMemo<PhoneCountryOption[]>(() => {
        const countryNamesByCode = new Map(
            countries.map((country) => [
                country.iso2,
                country.name,
            ]),
        );

        return getPhoneCountries()
            .map((code) => {
                const countryName = countryNamesByCode.get(code);

                if (!countryName) {
                    return null;
                }

                return {
                    countryCode: code,
                    callingCode: getCountryCallingCode(code),
                    countryName,
                };
            })
            .filter(
                (item): item is PhoneCountryOption => item !== null,
            )
            .sort((a, b) =>
                a.countryName.localeCompare(
                    b.countryName,
                    "pt-BR",
                ),
            );
    }, [countries]);

    const sortedCountries = useMemo(() => {
        return [...countries].sort((a, b) =>
            a.name.localeCompare(b.name, "pt-BR"),
        );
    }, [countries]);

    const sortedStates = useMemo(() => {
        return [...states].sort((a, b) =>
            a.name.localeCompare(b.name, "pt-BR"),
        );
    }, [states]);

    useEffect(() => {
        let cancelled = false;

        async function loadCountries() {
            setCountriesLoading(true);
            setCountriesError(false);

            try {
                const result = await getCountries();

                if (!cancelled) {
                    setCountries(result);
                }
            } catch {
                if (!cancelled) {
                    setCountriesError(true);
                }
            } finally {
                if (!cancelled) {
                    setCountriesLoading(false);
                }
            }
        }

        void loadCountries();

        return () => {
            cancelled = true;
        };
    }, []);

    useEffect(() => {
        let cancelled = false;

        async function loadStates() {
            if (!country) {
                setStatesLoading(false);
                return;
            }

            setStatesLoading(true);

            try {
                const result = await getStatesOfCountry(country);

                if (!cancelled) {
                    setStates(result);
                }
            } catch {
                if (!cancelled) {
                    setStatesError(true);
                }
            } finally {
                if (!cancelled) {
                    setStatesLoading(false);
                }
            }
        }

        void loadStates();

        return () => {
            cancelled = true;
        };
    }, [country]);

    function clearFieldError(field: keyof FormErrors) {
        setErrors((currentErrors) => {
            if (!currentErrors[field]) {
                return currentErrors;
            }

            const updatedErrors = { ...currentErrors };

            delete updatedErrors[field];

            return updatedErrors;
        });

        setFormStatus("idle");
    }

    function handleCountryChange(
        event: ChangeEvent<HTMLSelectElement>,
    ) {
        setCountry(event.target.value);
        setState("");
        setStates([]);
        setStatesError(false);
        setFormStatus("idle");
    }

    function handleFileChange(
        event: ChangeEvent<HTMLInputElement>,
    ) {
        const selectedFile = event?.target.files?.[0] ?? null;

        setResume(null);
        clearFieldError("resume");

        if (!selectedFile) {
            return;
        }

        const fileExtension = selectedFile.name
            .split(".")
            .pop()
            ?.toLowerCase();

        if (
            !fileExtension ||
            !ALLOWED_FILE_EXTENSIONS.includes(fileExtension)
        ) {
            setErrors((currentErrors) => ({
                ...currentErrors,
                resume: "Formato inválido. Envie DOC, DOCX, PDF ou TXT.",
            }));

            event.target.value = "";

            return;
        }

        if (selectedFile.size > MAX_FILE_SIZE) {
            setErrors((currentErrors) => ({
                ...currentErrors,
                resume: "O arquivo deve ter no máximo 1 MB.",
            }));

            event.target.value = "";

            return;
        }

        setResume(selectedFile);
    }

    function validateForm(): FormErrors {
        const validationErrors: FormErrors = {};

        if (!resume && errors.resume) {
            validationErrors.resume = errors.resume;
        }

        if (!firstName.trim()) {
            validationErrors.firstName = "Informe seu nome.";
        }

        if (!lastName.trim()) {
            validationErrors.lastName = "Informe seu sobrenome.";
        }

        if (!email.trim()) {
            validationErrors.email = "Informe seu endereço de e-mail.";
        } else if (
            !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
        ) {
            validationErrors.email = "Informe um e-mail válido.";
        }

        if (!interest) {
            validationErrors.interest = "Selecione uma área de interesse.";
        }

        if (!phoneCountryCode) {
            validationErrors.phoneCountryCode = "Selecione o código do país.";
        }

        if (!phone.trim()) {
            validationErrors.phone = "Informe seu telefone.";
        } else if (
            !phoneCountryCode ||
            !isValidPhoneNumber(
                phone,
                phoneCountryCode as CountryCode,
            )
        ) {
            validationErrors.phone = "Informe um telefone válido.";
        }

        if (!city.trim()) {
            validationErrors.city = "Informe sua cidade.";
        }

        if (!termsAccepted) {
            validationErrors.terms =
                "É necessário aceitar os Termos de Uso e a Política de Privacidade.";
        }

        if (resume) {
            const extension = resume.name
                .split(".")
                .pop()
                ?.toLowerCase();
            if (
                !extension ||
                !ALLOWED_FILE_EXTENSIONS.includes(extension)
            ) {
                validationErrors.resume =
                    "Formato de arquivo não permitido.";
            } else if (resume.size > MAX_FILE_SIZE) {
                validationErrors.resume =
                    "O arquivo deve ter no máximo 1 MB.";
            }
        }

        return validationErrors;
    }

    function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();

        setAttemptedSubmit(true);

        const validationErrors = validateForm();

        setErrors(validationErrors);
        setFormStatus("idle");

        if (Object.keys(validationErrors).length > 0) {
            const firstInvalidField = Object.keys(
                validationErrors,
            )[0];

            document
                .getElementById(firstInvalidField)
                ?.focus();

            return;
        }

        /*
         * FRONTEND ONLY:  
         * 
         * Não existe API, backend ou plataforma de recrutamento
         * conectada neste momento.
         * 
         * Não enviar, armazenar ou simular o recebimento
         * dos dados da candidatura.
        */

        setFormStatus("validated");
    }

    return (
        <section
            className={styles.section}
            aria-labelledby="join-talent-community-form-title"
        >
            <div className={styles.container}>
                <h2
                    id="join-talent-community-form-title"
                    className={styles.sectionTitle}
                >
                    Junte-se à Nossa Comunidade
                </h2>

                <div className={styles.card}>
                    <form
                        className={styles.form}
                        onSubmit={handleSubmit}
                        noValidate
                    >
                        <div className={styles.cardIntroduction}>
                            <p className={styles.cardLead}>
                                Envie seu currículo e destaque-se para os nossos recrutadores
                            </p>

                            <p className={styles.cardDescription}>
                                Anexe seu currículo nos formatos DOC, DOCX, PDF ou TXT.
                                O tamanho máximo permitido é de 1 MB.
                            </p>

                            <div className={styles.uploadControl}>
                                <input
                                    id="resume"
                                    name="resume"
                                    type="file"
                                    accept=".doc,.docx,.pdf,.txt"
                                    className={styles.fileInput}
                                    onChange={handleFileChange}
                                    aria-describedby={errors.resume ? "resume-error" : "resume-description"}
                                    aria-invalid={Boolean(errors.resume)}
                                />

                                <label
                                    htmlFor="resume"
                                    className={styles.uploadButton}
                                >
                                    Enviar currículo
                                </label>

                                <span
                                    className={styles.fileName}
                                    aria-live="polite"
                                >
                                    {resume
                                        ? resume.name
                                        : "Nenhum arquivo selecionado"
                                    }
                                </span>
                            </div>

                            <p
                                id="resume-description"
                                className={styles.fileDescription}
                            >
                                O envio do currículo é opcional nesta etapa da interface.
                            </p>

                            <FieldError
                                id="resume-error"
                                message={errors.resume}
                            />
                        </div>

                        <div className={styles.formGrid}>
                            <div className={styles.field}>
                                <label htmlFor="firstName">
                                    Nome <span>*</span>
                                </label>

                                <input
                                    id="firstName"
                                    name="firstName"
                                    type="text"
                                    autoComplete="given-name"
                                    value={firstName}
                                    onChange={(event) => {
                                        setFirstName(event.target.value);
                                        clearFieldError("firstName");
                                    }}
                                    aria-invalid={Boolean(errors.firstName)}
                                    aria-describedby={
                                        errors.firstName ? "firstName-error" : undefined
                                    }
                                    required
                                />

                                <FieldError
                                    id="firstName-error"
                                    message={errors.firstName}
                                />
                            </div>

                            <div className={styles.field}>
                                <label htmlFor="lastName">
                                    Sobrenome <span>*</span>
                                </label>

                                <input
                                    id="lastName"
                                    name="lastName"
                                    type="text"
                                    autoComplete="family-name"
                                    value={lastName}
                                    onChange={(event) => {
                                        setLastName(event.target.value);
                                        clearFieldError("lastName");
                                    }}
                                    aria-invalid={Boolean(errors.lastName)}
                                    aria-describedby={
                                        errors.lastName ? "lastName-error" : undefined
                                    }
                                    required
                                />

                                <FieldError
                                    id="lastName-error"
                                    message={errors.lastName}
                                />
                            </div>

                            <div className={styles.field}>
                                <label htmlFor="email">
                                    E-mail <span>*</span>
                                </label>

                                <input
                                    id="email"
                                    name="email"
                                    type="email"
                                    autoComplete="email"
                                    value={email}
                                    onChange={(event) => {
                                        setEmail(event.target.value);
                                        clearFieldError("email");
                                    }}
                                    aria-invalid={Boolean(errors.email)}
                                    aria-describedby={
                                        errors.email ? "email-error" : undefined
                                    }
                                    required
                                />

                                <FieldError
                                    id="email-error"
                                    message={errors.email}
                                />
                            </div>

                            <div className={styles.field}>
                                <label htmlFor="interest">
                                    Área de Interesse <span>*</span>
                                </label>

                                <select
                                    name="interest"
                                    id="interest"
                                    value={interest}
                                    onChange={(event) => {
                                        setInterest(event.target.value);
                                        clearFieldError("interest");
                                    }}
                                    aria-invalid={Boolean(errors.interest)}
                                    aria-describedby={
                                        errors.interest ? "interest-error" : undefined
                                    }
                                    required
                                >
                                    <option value="">
                                        Selecione uma área
                                    </option>

                                    {INTEREST_AREAS.map((area) => (
                                        <option
                                            key={area}
                                            value={area}
                                        >
                                            {area}
                                        </option>
                                    ))}
                                </select>

                                <FieldError
                                    id="interest-error"
                                    message={errors.interest}
                                />
                            </div>

                            <div className={styles.field}>
                                <label htmlFor="phoneCountryCode">
                                    DDI <span>*</span>
                                </label>

                                <select
                                    name="phoneCountryCode"
                                    id="phoneCountryCode"
                                    value={phoneCountryCode}
                                    onChange={(event) => {
                                        setPhoneCountryCode(
                                            event.target.value as CountryCode | "",
                                        );
                                        clearFieldError("phoneCountryCode");
                                    }}
                                    aria-invalid={Boolean(errors.phoneCountryCode)}
                                    aria-describedby={
                                        errors.phoneCountryCode ? "phoneCountryCode-error" : undefined
                                    }
                                    required
                                >
                                    <option value="">
                                        Selecione o DDI
                                    </option>

                                    {phoneCountries.map((item) => (
                                        <option
                                            key={item.countryCode}
                                            value={item.countryCode}
                                        >
                                            +{item.callingCode} - {item.countryName}
                                        </option>
                                    ))}
                                </select>

                                <FieldError
                                    id="phoneCountryCode-error"
                                    message={errors.phoneCountryCode}
                                />
                            </div>

                            <div className={styles.field}>
                                <label htmlFor="phone">
                                    Contato <span>*</span>
                                </label>

                                <input
                                    id="phone"
                                    name="phone"
                                    type="tel"
                                    autoComplete="tel-national"
                                    value={phone}
                                    onChange={(event) => {
                                        setPhone(event.target.value);
                                        clearFieldError("phone");
                                    }}
                                    aria-invalid={Boolean(errors.phone)}
                                    aria-describedby={
                                        errors.phone ? "phone-error" : undefined
                                    }
                                    required
                                />

                                <FieldError
                                    id="phone-error"
                                    message={errors.phone}
                                />
                            </div>

                            <div className={styles.field}>
                                <label htmlFor="country">
                                    País
                                </label>

                                <select
                                    name="country"
                                    id="country"
                                    value={country}
                                    onChange={handleCountryChange}
                                    aria-describedby="country-status"
                                >
                                    <option value="">
                                        {countriesLoading
                                            ? "Carregando países..."
                                            : "Selecione o país"}
                                    </option>

                                    {sortedCountries.map((item) => (
                                        <option
                                            key={item.iso2}
                                            value={item.iso2}
                                        >
                                            {item.name}
                                        </option>
                                    ))}
                                </select>

                                <span
                                    id="country-status"
                                    className={styles.fieldHint}
                                    aria-live="polite"
                                >
                                    {countriesLoading &&
                                        "Carregando lista de países."}

                                    {countriesError &&
                                        "Não foi possível carregar os países."}
                                </span>
                            </div>

                            <div className={styles.field}>
                                <label htmlFor="state">
                                    Estado
                                </label>

                                <select
                                    name="state"
                                    id="state"
                                    value={state}
                                    onChange={(event) => {
                                        setState(event.target.value);
                                        setFormStatus("idle");
                                    }}
                                    disabled={!country || statesLoading || statesError}
                                    aria-describedby="state-status"
                                >
                                    <option value="">
                                        {!country
                                            ? "Selecione primeiro um país"
                                            : statesLoading
                                                ? "Carregando estados..."
                                                : "Selecione o estado"}
                                    </option>

                                    {sortedStates.map((item) => (
                                        <option
                                            key={item.id}
                                            value={item.iso2 || item.name}
                                        >
                                            {item.name}
                                        </option>
                                    ))}
                                </select>

                                <span
                                    id="state-status"
                                    className={styles.fieldHint}
                                    aria-live="polite"
                                >
                                    {statesLoading &&
                                        "Carregando estados e províncias."}

                                    {statesError &&
                                        "Não foi possível carregar os estados."}

                                    {country &&
                                        !statesLoading &&
                                        !statesError &&
                                        states.length === 0 &&
                                        "Não há subdivisões disponíveis para este país."}
                                </span>
                            </div>

                            <div className={styles.field}>
                                <label htmlFor="city">
                                    Cidade <span>*</span>
                                </label>

                                <input
                                    id="city"
                                    name="city"
                                    type="text"
                                    autoComplete="address-level2"
                                    value={city}
                                    onChange={(event) => {
                                        setCity(event.target.value);
                                        clearFieldError("city");
                                    }}
                                    aria-invalid={Boolean(errors.city)}
                                    aria-describedby={
                                        errors.city ? "city-error" : undefined
                                    }
                                    required
                                />

                                <FieldError
                                    id="city-error"
                                    message={errors.city}
                                />
                            </div>
                        </div>

                        <div className={styles.consents}>
                            <div className={styles.checkboxField}>
                                <input
                                    id="terms"
                                    name="terms"
                                    type="checkbox"
                                    checked={termsAccepted}
                                    onChange={(event) => {
                                        setTermsAccepted(event.target.checked);
                                        clearFieldError("terms");
                                    }}
                                    aria-invalid={Boolean(errors.terms)}
                                    aria-describedby={
                                        errors.terms ? "terms-error" : undefined
                                    }
                                    required
                                />

                                <label htmlFor="terms">
                                    Li e aceito os{" "}

                                    {termsUrl ? (
                                        <a
                                            href={termsUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                        >
                                            Termos de Uso
                                        </a>
                                    ) : (
                                        <span className={styles.inlineLink}>
                                            Termos de Uso
                                        </span>
                                    )}

                                    {" "}e a{" "}

                                    {privacyUrl ? (
                                        <a
                                            href={privacyUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                        >
                                            Política de Privacidade
                                        </a>
                                    ) : (
                                        <span className={styles.inlineLink}>
                                            Política de Privacidade
                                        </span>
                                    )}
                                    .
                                    {" "} <span className={styles.required}>*</span>
                                </label>
                            </div>

                            <FieldError
                                id="terms-error"
                                message={errors.terms}
                            />

                            <div className={styles.checkboxField}>
                                <input
                                    id="marketingConsent"
                                    name="marketingConsent"
                                    type="checkbox"
                                    checked={marketingConsent}
                                    onChange={(event) => {
                                        setMarketingConsent(event.target.checked);
                                        setFormStatus("idle")
                                    }}
                                />

                                <label htmlFor="marketingConsent">
                                    Aceito receber comunicações promocionais
                                    e novidades da Belmont Global.
                                </label>
                            </div>

                            <div className={styles.checkboxField}>
                                <input
                                    id="messagingConsent"
                                    name="messagingConsent"
                                    type="checkbox"
                                    checked={messagingConsent}
                                    onChange={(event) => {
                                        setMessagingConsent(event.target.checked);
                                        setFormStatus("idle");
                                    }}
                                />

                                <label htmlFor="messagingConsent">
                                    Aceito receber comunicações por SMS e
                                    WhatsApp.
                                </label>
                            </div>
                        </div>

                        <div className={styles.submitArea}>
                            <button
                                type="submit"
                                className={styles.submitButton}
                            >
                                Enviar
                            </button>

                            {formStatus === "validated" && (
                                <p
                                    className={styles.formMessage}
                                    role="status"
                                    aria-live="polite"
                                >
                                    Os campos foram validados. O recebimento
                                    de candidaturas ainda não está integrado.
                                    Seus dados não foram enviados nem armazenados.
                                </p>
                            )}

                            {attemptedSubmit &&
                                Object.keys(errors).length > 0 && (
                                    <p className={styles.formError} role="alert">
                                        Verificar os campos destacados antes
                                        de continuar.
                                    </p>
                                )}
                        </div>
                    </form>
                </div>
            </div>
        </section>
    );
}