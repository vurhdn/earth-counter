import React, { useState } from "react";
import Button from "react-bootstrap/Button";
import Modal from "react-bootstrap/Modal";
import Form from "react-bootstrap/Form";
import Alert from "react-bootstrap/Alert";
import { createUser } from "../utils/api";
import { Formik } from "formik";
import { object, string } from "yup";

const schema = object().shape({
  name: string().required(),
  email: string().email().required(),
});

function MyVerticallyCenteredModal(props) {
  const [showError, setShowError] = useState(false);
  const onSubmit = async (data) => {
    const body = data.phone ? data : { ...data, phone: "0" };
    const result = await createUser(body);
    if (result.status !== 200) {
      console.log("RESULT", result);
      setShowError(true);
      props.handleError();
    } else {
      props.onSubmit();
    }
  };

  return (
    <Modal
      {...props}
      size="md"
      aria-labelledby="contained-modal-title-vcenter"
      centered
    >
      <Formik
        validationSchema={schema}
        onSubmit={onSubmit}
        initialValues={{
          name: "",
          phone: "",
          email: "",
        }}
      >
        {({
          handleSubmit,
          handleChange,
          handleBlur,
          values,
          touched,
          isValid,
          errors,
        }) => {
          console.log("ERRORS", errors, touched);
          return (
            <Form noValidate onSubmit={handleSubmit}>
              <Modal.Header closeButton>
                <Modal.Title id="contained-modal-title-vcenter">
                  Join Now
                </Modal.Title>
              </Modal.Header>
              <Modal.Body>
                <Form.Group className="mb-2" controlId="validationCustom01">
                  <Form.Label>Name :</Form.Label>
                  <Form.Control
                    type="text"
                    placeholder="First name"
                    value={values?.name || ""}
                    name="name"
                    onChange={handleChange}
                    isInvalid={!!errors.name}
                  />
                  <Form.Control.Feedback type="invalid">
                    Please provide a valid name.
                  </Form.Control.Feedback>
                </Form.Group>
                <Form.Group className="mb-2" controlId="validationCustom01">
                  <Form.Label>Email :</Form.Label>
                  <Form.Control
                    type="email"
                    placeholder="Email Address"
                    value={values?.email || ""}
                    name="email"
                    onChange={handleChange}
                    isInvalid={!!errors.email}
                  />
                  <Form.Control.Feedback type="invalid">
                    Please provide a valid email.
                  </Form.Control.Feedback>
                </Form.Group>
                <Form.Group className="mb-2" controlId="validationCustom01">
                  <Form.Label>Phone :</Form.Label>
                  <Form.Control
                    type="text"
                    placeholder="Phone Number (optional)"
                    value={values?.phone || ""}
                    name="phone"
                    onChange={handleChange}
                  />
                  {/* <Form.Control.Feedback type="invalid">Please provide a valid Phone number.</Form.Control.Feedback> */}
                </Form.Group>
                {showError && (
                  <Alert key="danger" variant="danger">
                    User already registered
                  </Alert>
                )}
              </Modal.Body>
              <Modal.Footer>
                <Button className="bg-dark" type="submit">
                  Submit
                </Button>
              </Modal.Footer>
            </Form>
          );
        }}
      </Formik>
    </Modal>
  );
}
export default MyVerticallyCenteredModal;
