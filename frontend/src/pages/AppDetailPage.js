import React from "react";
import { useParams } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import { Container, Row, Col, Card, Carousel } from "react-bootstrap";
import appsData from "../data/apps-data.json";
import CustomCard from "../components/CustomCard";
import { useTranslation } from "react-i18next";

export default function AppDetailPage() {
  const { appId } = useParams();
  const { t, i18n } = useTranslation();

  const app = appsData.apps.find((a) => a.id === appId);

  const screenshots =
    app?.id === "bashdafter"
      ? app.screenshots?.[i18n.language] || app.screenshots?.en || []
      : app?.screenshots || [];

  const screenshotCaptions =
    app?.id === "bashdafter"
      ? app.screenshotCaptions?.[i18n.language] ||
        app.screenshotCaptions?.en ||
        []
      : [];

  if (!app) {
    return (
      <MainLayout>
        <Container className="my-5">
          <h2>{t("apps.notFound.title")}</h2>
          <p>{t("apps.notFound.description")}</p>
        </Container>
      </MainLayout>
    );
  }

  return (
    <MainLayout>
      <Container className="my-5">
        {/* Banner */}
        <Row className="mb-4">
          <Col>
            <img
              src={`/assets/banners/${app.image}`}
              alt={`${t(`apps.${app.id}.title`)} banner`}
              className="w-100 rounded shadow"
              style={{ maxHeight: "300px", objectFit: "cover" }}
            />
          </Col>
        </Row>

        {screenshots && screenshots.length > 0 && (
          <Row className="mb-4">
            <Col>
              <Carousel>
                {screenshots.map((shot, idx) => (
                  <Carousel.Item key={idx}>
                    <img
                      src={`/assets/screenshots/${shot}`}
                      alt={`${app.title} screenshot ${idx + 1}`}
                      className="d-block w-100 rounded shadow"
                      style={{
                        maxHeight: "600px",
                        objectFit: "contain",
                      }}
                    />
                    <Carousel.Caption className="bg-dark bg-opacity-75 rounded p-3">
                      <h5>{screenshotCaptions[idx]?.title}</h5>
                      <p>{screenshotCaptions[idx]?.description}</p>
                    </Carousel.Caption>
                  </Carousel.Item>
                ))}
              </Carousel>
            </Col>
          </Row>
        )}

        {/* Details */}
        <Row>
          <Col md={8}>
            <CustomCard
              title={t(`apps.${app.id}.title`)}
              description={t(`apps.${app.id}.description`)}
              features={app.features.map((f, i) =>
                t(`apps.${app.id}.features.${i}`),
              )}
              benefits={app.benefits.map((b, i) =>
                t(`apps.${app.id}.benefits.${i}`),
              )}
              targets={app.targets.map((tgt, i) =>
                t(`apps.${app.id}.targets.${i}`),
              )}
              link={app.link}
              cta={t("apps.learnMore")}
              variant="detail"
            />
            {app.id === "bashdafter" && (
              <Card className="custom-card shadow-sm mt-4">
                <Card.Body>
                  <h4 className="mb-4">Key Features</h4>

                  <Row>
                    <Col md={4} className="mb-3">
                      <Card className="h-100 text-center">
                        <Card.Body>
                          <h5>👥 {t("apps.bashdafterPage.customers")}</h5>
                          <p>{t("apps.bashdafterPage.customersDesc")}</p>
                        </Card.Body>
                      </Card>
                    </Col>

                    <Col md={4} className="mb-3">
                      <Card className="h-100 text-center">
                        <Card.Body>
                          <h5>🛒 {t("apps.bashdafterPage.purchases")}</h5>
                          <p>{t("apps.bashdafterPage.purchasesDesc")}</p>
                        </Card.Body>
                      </Card>
                    </Col>

                    <Col md={4} className="mb-3">
                      <Card className="h-100 text-center">
                        <Card.Body>
                          <h5>💳 {t("apps.bashdafterPage.payments")}</h5>
                          <p>{t("apps.bashdafterPage.paymentsDesc")}</p>
                        </Card.Body>
                      </Card>
                    </Col>

                    <Col md={4} className="mb-3">
                      <Card className="h-100 text-center">
                        <Card.Body>
                          <h5>📦 {t("apps.bashdafterPage.inventory")}</h5>
                          <p>{t("apps.bashdafterPage.inventoryDesc")}</p>
                        </Card.Body>
                      </Card>
                    </Col>

                    <Col md={4} className="mb-3">
                      <Card className="h-100 text-center">
                        <Card.Body>
                          <h5>📱 {t("apps.bashdafterPage.whatsapp")}</h5>
                          <p>{t("apps.bashdafterPage.whatsappDesc")}</p>
                        </Card.Body>
                      </Card>
                    </Col>

                    <Col md={4} className="mb-3">
                      <Card className="h-100 text-center">
                        <Card.Body>
                          <h5>📄 {t("apps.bashdafterPage.pdf")}</h5>
                          <p>{t("apps.bashdafterPage.pdfDesc")}</p>
                        </Card.Body>
                      </Card>
                    </Col>

                    <Col md={4} className="mb-3">
                      <Card className="h-100 text-center">
                        <Card.Body>
                          <h5>🎤 {t("apps.bashdafterPage.voice")}</h5>
                          <p>{t("apps.bashdafterPage.voiceDesc")}</p>
                        </Card.Body>
                      </Card>
                    </Col>

                    <Col md={4} className="mb-3">
                      <Card className="h-100 text-center">
                        <Card.Body>
                          <h5>🌐 {t("apps.bashdafterPage.languages")}</h5>
                          <p>{t("apps.bashdafterPage.languagesDesc")}</p>
                        </Card.Body>
                      </Card>
                    </Col>

                    <Col md={4} className="mb-3">
                      <Card className="h-100 text-center">
                        <Card.Body>
                          <h5>🏪 {t("apps.bashdafterPage.multishop")}</h5>
                          <p>{t("apps.bashdafterPage.multishopDesc")}</p>
                        </Card.Body>
                      </Card>
                    </Col>
                  </Row>
                </Card.Body>
              </Card>
            )}
          </Col>

          {/* Side Card */}
          <Col md={4}>
            <Card className="custom-card shadow-sm">
              <Card.Body>
                <Card.Title>
                  {t("apps.detail.about")} {t(`apps.${app.id}.title`)}
                </Card.Title>
                <Card.Text>
                  {t("apps.detail.learn")} {t(`apps.${app.id}.title`)}{" "}
                  {t("apps.detail.journey")}
                </Card.Text>
              </Card.Body>
            </Card>
            {app.id === "bashdafter" && (
              <Card className="custom-card shadow-sm border-primary mt-3">
                <Card.Body className="text-center">
                  <h5>🚀 {t("apps.bashdafterPage.betaVersion")}</h5>

                  <p>{app.version}</p>

                  <a href={app.downloadUrl} className="btn btn-primary w-100">
                    {t("apps.bashdafterPage.downloadApk")}
                  </a>

                  <small className="text-muted d-block mt-2">
                    {t("apps.bashdafterPage.androidPackage")}
                  </small>
                </Card.Body>
              </Card>
            )}
          </Col>
        </Row>
      </Container>
    </MainLayout>
  );
}
